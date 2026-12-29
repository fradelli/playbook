using Board.Application.Errors;
using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;

namespace Board.Application.Access;

/// <summary>Uses a link to set the password of its account, and ends the sessions of the account.</summary>
public sealed class SetPassword(
    IAccountStore accounts,
    ILinkStore links,
    ISessionStore sessions,
    IPasswordHasher passwords,
    IRateLimiter limiter,
    ITransaction transaction,
    TimeProvider clock)
{
    public const int PasswordMinimumLength = 12;
    public const int PasswordMaximumLength = 128;

    private const int MinimumBesidesUsername = 8;

    /// <summary>Returns null when the password was set.</summary>
    public async Task<ApplicationError?> ExecuteAsync(
        string token,
        string password,
        string address,
        CancellationToken cancellationToken)
    {
        if (await limiter.CountAsync(RateLimit.UseLinkPerAddress, address, cancellationToken) is { } wait)
        {
            return AccessErrors.TooManyRequests(wait);
        }

        var tokenHash = OpaqueToken.Hash(token);

        // The account comes first, because its lock must be taken before the one of the link.
        if (await links.FindAccountAsync(tokenHash, cancellationToken) is not { } accountId)
        {
            return AccessErrors.InvalidLink;
        }

        var result = await transaction.RunAsync(
            () => SetAsync(accountId, tokenHash, password, cancellationToken),
            cancellationToken);

        return result.Error;
    }

    private async Task<Result<Account>> SetAsync(
        Guid accountId,
        string tokenHash,
        string password,
        CancellationToken cancellationToken)
    {
        var account = await accounts.LockAsync(accountId, cancellationToken);
        var link = await links.LockAsync(tokenHash, cancellationToken);
        var now = clock.GetUtcNow();

        // A newer link may have replaced this one while it waited.
        if (link is null || account is not { IsEnabled: true })
        {
            return AccessErrors.InvalidLink;
        }

        if (link.UsedAt is not null)
        {
            return AccessErrors.LinkAlreadyUsed;
        }

        if (link.IsExpired(now))
        {
            return AccessErrors.LinkExpired;
        }

        if (IsMostlyUsername(password, account.Username))
        {
            return AccessErrors.WeakPassword;
        }

        account.SetPassword(await passwords.HashAsync(password, cancellationToken));
        link.Use(now);
        await sessions.RevokeAllAsync(account.Id, now, cancellationToken);

        return account;
    }

    /// <summary>Refuses a password such as <c>ana.silva2026</c> and accepts one that holds the name by chance.</summary>
    private static bool IsMostlyUsername(string password, string username) =>
        password.Replace(username, string.Empty, StringComparison.OrdinalIgnoreCase).Length < MinimumBesidesUsername;
}
