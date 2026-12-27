using Board.Application.Access;
using Board.Infrastructure.Persistence;

namespace Board.Infrastructure.Access;

internal sealed class AccessTransaction(BoardDbContext context) : IAccessTransaction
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
