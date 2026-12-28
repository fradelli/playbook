using Board.Domain.Work;

namespace Board.Application.Work;

/// <param name="Key">The ID of the item.</param>
/// <param name="Version">The version that the caller read.</param>
/// <param name="ActorId">The account that makes the change.</param>
public sealed record ChangeTarget(string Key, int Version, Guid ActorId);

/// <param name="Reason">Why the item cannot go on.</param>
/// <param name="Action">What someone must do.</param>
public sealed record BlockReason(string Reason, string Action);

public sealed record StatusChange
{
    public required WorkItemStatus Status { get; init; }

    /// <summary>Needed only when a finished item opens again.</summary>
    public WorkItemPriority? Priority { get; init; }

    /// <summary>Raises the open dependencies that have a lower priority, instead of refusing the change.</summary>
    public bool RaisesDependencies { get; init; }

    /// <summary>Replaces the current result when the item becomes done.</summary>
    public string? Result { get; init; }

    /// <summary>Needed to block an item that has no pending condition.</summary>
    public BlockReason? Block { get; init; }
}

public enum OrderSide
{
    Before,
    After,
}

public sealed record OrderChange
{
    public required OrderSide Side { get; init; }

    /// <summary>The other item, or null to go before or after every item of the same priority.</summary>
    public string? NextToKey { get; init; }

    /// <summary>An open status. Null keeps the current one.</summary>
    public WorkItemStatus? Status { get; init; }

    /// <summary>Null keeps the current one.</summary>
    public WorkItemPriority? Priority { get; init; }

    /// <summary>Raises the open dependencies that have a lower priority, instead of refusing the change.</summary>
    public bool RaisesDependencies { get; init; }

    /// <summary>Needed to block an item that has no pending condition.</summary>
    public BlockReason? Block { get; init; }
}

/// <param name="AssigneeUsername">Null leaves the item without an assignee.</param>
/// <param name="Branch">The branch of the work.</param>
/// <param name="NextAction">Markdown.</param>
public sealed record WorkDetails(string? AssigneeUsername, string? Branch, string? NextAction);
