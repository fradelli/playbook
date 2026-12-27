namespace Board.Domain.Work;

public enum WorkItemType
{
    Epic,
    Story,
    Task,
}

public enum WorkItemStatus
{
    Planned,
    Ready,
    InProgress,
    Blocked,
    Done,
    Cancelled,
}

/// <summary>From the most to the least urgent.</summary>
public enum WorkItemPriority
{
    P0,
    P1,
    P2,
    P3,
}

public enum ChecklistKind
{
    Subtask,
    Criterion,
}

public enum LinkKind
{
    DependsOn,
    RelatesTo,
}

public static class WorkItemStatusExtensions
{
    public static bool IsFinal(this WorkItemStatus status) =>
        status is WorkItemStatus.Done or WorkItemStatus.Cancelled;
}
