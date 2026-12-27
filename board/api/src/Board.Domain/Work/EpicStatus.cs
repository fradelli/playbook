namespace Board.Domain.Work;

/// <summary>An epic has no status of its own. It always comes from its children.</summary>
public static class EpicStatus
{
    /// <summary>
    /// An epic starts with the first child that starts or ends as done, and ends when every child ended.
    /// Before that, it has the most advanced status of its children.
    /// </summary>
    public static WorkItemStatus Compute(IReadOnlyCollection<WorkItemStatus> children)
    {
        ArgumentNullException.ThrowIfNull(children);

        if (children.Count == 0)
        {
            return WorkItemStatus.Planned;
        }

        var hasDone = children.Contains(WorkItemStatus.Done);

        if (children.All(status => status.IsFinal()))
        {
            return hasDone ? WorkItemStatus.Done : WorkItemStatus.Cancelled;
        }

        if (hasDone || children.Contains(WorkItemStatus.InProgress))
        {
            return WorkItemStatus.InProgress;
        }

        if (children.Contains(WorkItemStatus.Blocked))
        {
            return WorkItemStatus.Blocked;
        }

        return children.Contains(WorkItemStatus.Ready) ? WorkItemStatus.Ready : WorkItemStatus.Planned;
    }
}
