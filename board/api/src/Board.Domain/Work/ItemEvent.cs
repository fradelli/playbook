namespace Board.Domain.Work;

public enum ItemEventKind
{
    Status,
    Priority,
    Order,
    Details,
}

public enum ItemField
{
    Status,
    Priority,
    Result,
    Order,
    Assignee,
    Branch,
    NextAction,

    /// <summary>What a new condition waits for.</summary>
    Condition,
}

/// <param name="Field">What changed.</param>
/// <param name="From">The value before, or null when there was none.</param>
/// <param name="To">The value after, or null when it was removed.</param>
public sealed record FieldChange(ItemField Field, string? From, string? To);

/// <summary>One change of an item. The database lets nobody edit or delete it.</summary>
public sealed class ItemEvent
{
    public ItemEvent(
        Guid id,
        Guid workItemId,
        Guid actorId,
        ItemEventKind kind,
        IReadOnlyList<FieldChange> changes,
        DateTimeOffset now)
    {
        Id = id;
        WorkItemId = workItemId;
        ActorId = actorId;
        Kind = kind;
        Changes = changes;
        CreatedAt = now;
    }

    // EF Core creates the rows that it reads with this one.
    private ItemEvent()
    {
    }

    public Guid Id { get; private set; }

    public Guid WorkItemId { get; private set; }

    /// <summary>The account that made the change.</summary>
    public Guid ActorId { get; private set; }

    public ItemEventKind Kind { get; private set; }

    public IReadOnlyList<FieldChange> Changes { get; private set; } = [];

    public DateTimeOffset CreatedAt { get; private set; }
}
