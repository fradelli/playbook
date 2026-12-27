using Board.Application.Access;
using Board.Domain.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Access;

internal sealed class SessionStore(BoardDbContext context) : ISessionStore
{
    public async Task<(Session Session, Account Account)?> FindAsync(
        string tokenHash,
        CancellationToken cancellationToken)
    {
        var found = await context.Set<Session>().AsNoTracking()
            .Where(session => session.TokenHash == tokenHash)
            .Join(
                context.Set<Account>(),
                session => session.AccountId,
                account => account.Id,
                (session, account) => new { session, account })
            .SingleOrDefaultAsync(cancellationToken);

        return found is null ? null : (found.session, found.account);
    }

    public async Task<Session?> LockAsync(Guid id, CancellationToken cancellationToken)
    {
        var sessions = await context.Set<Session>()
            .FromSql($"SELECT * FROM board.session WHERE id = {id} FOR UPDATE")
            .ToListAsync(cancellationToken);

        return sessions.SingleOrDefault();
    }

    public Task RevokeAsync(Guid id, DateTimeOffset now, CancellationToken cancellationToken) =>
        RevokeAsync(context.Set<Session>().Where(session => session.Id == id), now, cancellationToken);

    public Task RevokeAllAsync(Guid accountId, DateTimeOffset now, CancellationToken cancellationToken) =>
        RevokeAsync(context.Set<Session>().Where(session => session.AccountId == accountId), now, cancellationToken);

    public void Add(Session session) => context.Add(session);

    private static Task<int> RevokeAsync(
        IQueryable<Session> sessions,
        DateTimeOffset now,
        CancellationToken cancellationToken) =>
        sessions
            .Where(session => session.RevokedAt == null)
            .ExecuteUpdateAsync(update => update.SetProperty(session => session.RevokedAt, now), cancellationToken);
}
