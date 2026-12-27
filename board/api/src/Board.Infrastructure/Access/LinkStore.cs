using Board.Application.Access;
using Board.Domain.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Access;

internal sealed class LinkStore(BoardDbContext context) : ILinkStore
{
    public Task<Guid?> FindAccountAsync(string tokenHash, CancellationToken cancellationToken) =>
        context.Set<AccountLink>()
            .Where(link => link.TokenHash == tokenHash)
            .Select(link => (Guid?)link.AccountId)
            .SingleOrDefaultAsync(cancellationToken);

    public async Task<AccountLink?> LockAsync(string tokenHash, CancellationToken cancellationToken)
    {
        var links = await context.Set<AccountLink>()
            .FromSql($"SELECT * FROM board.account_link WHERE token_hash = {tokenHash} FOR UPDATE")
            .ToListAsync(cancellationToken);

        return links.SingleOrDefault();
    }

    public Task DeleteUnusedAsync(Guid accountId, CancellationToken cancellationToken) =>
        context.Set<AccountLink>()
            .Where(link => link.AccountId == accountId && link.UsedAt == null)
            .ExecuteDeleteAsync(cancellationToken);

    public void Add(AccountLink link) => context.Add(link);
}
