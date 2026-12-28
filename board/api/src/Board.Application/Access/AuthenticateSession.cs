using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>
/// Checks a session against the database on every request, so a revoked session or a new role counts at the
/// next one. At most once in 24 hours, the check also extends the idle limit.
/// </summary>
public sealed class AuthenticateSession(
    ISessionStore sessions,
    IAccountStore accounts,
    ITransaction transaction,
    TimeProvider clock)
{
    public async Task<Result<CurrentSession>> ExecuteAsync(string token, CancellationToken cancellationToken)
    {
        var now = clock.GetUtcNow();

        if (await sessions.FindAsync(OpaqueToken.Hash(token), cancellationToken) is not var (session, account)
            || !IsValid(session, account, now))
        {
            return AccessErrors.InvalidSession;
        }

        return session.NeedsExtension(now)
            ? await transaction.RunAsync(() => ExtendAsync(session, now, cancellationToken), cancellationToken)
            : new CurrentSession(account, session.Id);
    }

    /// <summary>Another request may have ended or extended the session meanwhile, so it reads both rows again.</summary>
    private async Task<Result<CurrentSession>> ExtendAsync(
        Session found,
        DateTimeOffset now,
        CancellationToken cancellationToken)
    {
        var account = await accounts.LockAsync(found.AccountId, cancellationToken);
        var session = await sessions.LockAsync(found.Id, cancellationToken);

        if (account is null || session is null || !IsValid(session, account, now))
        {
            return AccessErrors.InvalidSession;
        }

        if (session.NeedsExtension(now))
        {
            session.Extend(now);
        }

        return new CurrentSession(account, session.Id);
    }

    private static bool IsValid(Session session, Account account, DateTimeOffset now) =>
        session.IsActive(now) && account.IsEnabled;
}
