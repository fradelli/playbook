using System.ComponentModel.DataAnnotations;
using Board.Application.Work;
using Board.Domain.Access;
using Board.Domain.Work;

namespace Board.Api.Contracts;

/// <summary>Every change names the version that the caller read. An old one receives 409.</summary>
public abstract record VersionedRequest
{
    public required int Version { get; init; }
}

public sealed record BlockRequest
{
    /// <summary>Why the item cannot go on. Markdown.</summary>
    [Required, MaxLength(2000)]
    public required string Reason { get; init; }

    /// <summary>What someone must do. Markdown.</summary>
    [Required, MaxLength(2000)]
    public required string Action { get; init; }

    internal BlockReason ToReason() => new(Reason.Trim(), Action.Trim());
}

public sealed record ChangeStatusRequest : VersionedRequest
{
    public required WorkItemStatus Status { get; init; }

    /// <summary>Needed only when a finished item opens again.</summary>
    public WorkItemPriority? Priority { get; init; }

    /// <summary>Raises the open dependencies that have a lower priority, instead of refusing the change.</summary>
    public bool RaisesDependencies { get; init; }

    /// <summary>Markdown. Needed when the item becomes done and has no result yet.</summary>
    [MaxLength(20000)]
    public string? Result { get; init; }

    /// <summary>Needed to block an item that has no open condition.</summary>
    public BlockRequest? Block { get; init; }

    internal StatusChange ToChange() => new()
    {
        Status = Status,
        Priority = Priority,
        RaisesDependencies = RaisesDependencies,
        Result = Result,
        Block = Block?.ToReason(),
    };
}

public sealed record ChangePriorityRequest : VersionedRequest
{
    public required WorkItemPriority Priority { get; init; }

    /// <summary>Raises the open dependencies that have a lower priority, instead of refusing the change.</summary>
    public bool RaisesDependencies { get; init; }
}

public sealed record ChangeOrderRequest : VersionedRequest
{
    public required OrderSide Side { get; init; }

    /// <summary>The ID of an open item of the same priority. Null means every item of that priority.</summary>
    [MaxLength(50)]
    public string? NextTo { get; init; }

    /// <summary>Moves the item to another open status too. Null keeps the current one.</summary>
    public WorkItemStatus? Status { get; init; }

    /// <summary>Changes the priority too. Null keeps the current one.</summary>
    public WorkItemPriority? Priority { get; init; }

    /// <summary>Raises the open dependencies that have a lower priority, instead of refusing the change.</summary>
    public bool RaisesDependencies { get; init; }

    /// <summary>Needed to block an item that has no open condition.</summary>
    public BlockRequest? Block { get; init; }

    internal OrderChange ToChange() => new()
    {
        Side = Side,
        NextToKey = NextTo,
        Status = Status,
        Priority = Priority,
        RaisesDependencies = RaisesDependencies,
        Block = Block?.ToReason(),
    };
}

/// <summary>Replaces the three details. A null one becomes empty.</summary>
public sealed record ChangeDetailsRequest : VersionedRequest
{
    [MaxLength(Username.MaximumLength)]
    public string? AssigneeUsername { get; init; }

    [MaxLength(255)]
    public string? Branch { get; init; }

    /// <summary>Markdown.</summary>
    [MaxLength(4000)]
    public string? NextAction { get; init; }
}

internal sealed record AssigneeResponse([property: Required] string Username, [property: Required] string DisplayName)
{
    public static AssigneeResponse From(Account account) => new(account.Username, account.DisplayName);
}

/// <param name="Field">What changed.</param>
/// <param name="From">The value before, or null when there was none.</param>
/// <param name="To">The value after, or null when it was removed.</param>
internal sealed record FieldChangeResponse([property: Required] ItemField Field, string? From, string? To);

/// <param name="Kind">The operation that made the change.</param>
/// <param name="Actor">The name of the account that made it.</param>
/// <param name="CreatedAt">When it happened.</param>
/// <param name="Changes">Only what became different.</param>
internal sealed record ItemEventResponse(
    [property: Required] ItemEventKind Kind,
    [property: Required] string Actor,
    [property: Required] DateTimeOffset CreatedAt,
    [property: Required] IReadOnlyList<FieldChangeResponse> Changes)
{
    public static ItemEventResponse From(ItemEventEntry entry) => new(
        entry.Event.Kind,
        entry.ActorName,
        entry.Event.CreatedAt,
        [.. entry.Event.Changes.Select(change => new FieldChangeResponse(change.Field, change.From, change.To))]);
}
