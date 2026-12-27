using Board.Application.Access;
using Board.Domain.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Access;

internal sealed class AccountStore(BoardDbContext context) : IAccountStore
{
    public async Task<IReadOnlyList<Account>> ListAsync(CancellationToken cancellationToken) =>
        await context.Set<Account>().AsNoTracking()
            .OrderBy(account => account.Username)
            .ToListAsync(cancellationToken);

    public Task<Account?> FindAsync(string username, CancellationToken cancellationToken) =>
        context.Set<Account>().AsNoTracking()
            .SingleOrDefaultAsync(account => account.Username == username, cancellationToken);

    public async Task<Account?> LockAsync(Guid id, CancellationToken cancellationToken)
    {
        var accounts = await context.Set<Account>()
            .FromSql($"SELECT * FROM board.account WHERE id = {id} FOR UPDATE")
            .ToListAsync(cancellationToken);

        return accounts.SingleOrDefault();
    }

    // The order makes two operations at the same time lock the rows in the same sequence.
    public async Task<IReadOnlyList<Account>> LockWorkingAdministratorsAsync(CancellationToken cancellationToken) =>
        await context.Set<Account>()
            .FromSql(
                $"""
                SELECT * FROM board.account
                WHERE role = 'admin' AND disabled_at IS NULL AND password_hash IS NOT NULL
                ORDER BY id
                FOR UPDATE
                """)
            .ToListAsync(cancellationToken);

    public async Task<bool> TryCreateAsync(Account account, CancellationToken cancellationToken)
    {
        var role = SnakeCaseEnumConverter<AccountRole>.ToText(account.Role);

        // EF Core has no insert that ignores a conflict, and a failed one would end the transaction.
        var rows = await context.Database.ExecuteSqlAsync(
            $"""
            INSERT INTO board.account (id, username, display_name, role, created_at)
            VALUES ({account.Id}, {account.Username}, {account.DisplayName}, {role}, {account.CreatedAt})
            ON CONFLICT (username) DO NOTHING
            """,
            cancellationToken);

        return rows == 1;
    }
}
