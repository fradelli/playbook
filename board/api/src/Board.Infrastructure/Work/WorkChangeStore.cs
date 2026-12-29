using Board.Application.Work;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Work;

internal sealed class WorkChangeStore(BoardDbContext context) : IWorkChangeStore
{
    // The import takes the same lock.
    public Task LockAsync(CancellationToken cancellationToken) =>
        context.Database.ExecuteSqlAsync(
            $"LOCK TABLE board.work_item IN SHARE ROW EXCLUSIVE MODE",
            cancellationToken);

    public async Task<IReadOnlyList<WorkItem>> GetForChangeAsync(
        IReadOnlyCollection<Guid> ids,
        CancellationToken cancellationToken) =>
        ids.Count == 0
            ? []
            : await context.Set<WorkItem>().Where(item => ids.Contains(item.Id)).ToListAsync(cancellationToken);

    public void Add(ItemEvent itemEvent) => context.Add(itemEvent);

    public void Add(Condition condition) => context.Add(condition);
}
