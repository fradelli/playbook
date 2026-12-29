using Board.Domain.Work;

namespace Board.Application.Work;

/// <summary>What a change of an item writes. Every operation runs inside a transaction.</summary>
public interface IWorkChangeStore
{
    /// <summary>
    /// Waits until no other change or import runs, and holds the next ones until the transaction ends. A rule can then
    /// trust the other items that it read. Reads never wait.
    /// </summary>
    Task LockAsync(CancellationToken cancellationToken);

    /// <summary>Returns the items in no order. The transaction saves what changes in them.</summary>
    Task<IReadOnlyList<WorkItem>> GetForChangeAsync(
        IReadOnlyCollection<Guid> ids,
        CancellationToken cancellationToken);

    void Add(ItemEvent itemEvent);

    void Add(Condition condition);
}
