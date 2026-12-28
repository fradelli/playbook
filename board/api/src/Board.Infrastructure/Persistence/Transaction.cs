using Board.Application.Transactions;

namespace Board.Infrastructure.Persistence;

internal sealed class Transaction(BoardDbContext context) : ITransaction
{
    public async Task<T> RunAsync<T>(Func<Task<T>> work, CancellationToken cancellationToken)
    {
        // A row kept from an earlier transaction of the request would hide the one that a lock reads now.
        context.ChangeTracker.Clear();
        await using var transaction = await context.Database.BeginTransactionAsync(cancellationToken);
        var result = await work();
        await context.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return result;
    }
}
