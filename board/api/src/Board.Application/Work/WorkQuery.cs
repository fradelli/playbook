using Board.Domain.Work;

namespace Board.Application.Work;

public enum WorkReadiness
{
    /// <summary>Ready, with every dependency done and every start condition resolved.</summary>
    CanStart,

    /// <summary>Planned, with every dependency done. The owner can decide whether it becomes ready.</summary>
    PlannedWithoutOpenDependency,
}

/// <summary>A filter without a value lets every item pass.</summary>
public sealed record WorkQuery
{
    /// <summary>The slug of a project.</summary>
    public string? Project { get; init; }

    public WorkItemType? Type { get; init; }

    public WorkItemStatus? Status { get; init; }

    public WorkItemPriority? Priority { get; init; }

    public Guid? AssigneeId { get; init; }

    public bool IsUnassigned { get; init; }

    public WorkReadiness? Readiness { get; init; }

    /// <summary>Words that the ID or the title must have.</summary>
    public string? Text { get; init; }

    /// <summary>How many finished items may enter the answer.</summary>
    public int FinishedLimit { get; init; }

    /// <summary>Returns the items that pass every filter, without the archived ones and in no order.</summary>
    public IEnumerable<WorkMapItem> Filter(WorkMap map)
    {
        ArgumentNullException.ThrowIfNull(map);

        var words = (Text ?? string.Empty).Split(' ', StringSplitOptions.RemoveEmptyEntries);

        return map.Items.Where(item => !item.IsArchived && Accepts(map, item, words));
    }

    private bool Accepts(WorkMap map, WorkMapItem item, string[] words) =>
        (Project is null || item.Project == Project)
        && (Type is null || item.Type == Type)
        && (Status is null || map.GetStatus(item) == Status)
        && (Priority is null || item.Priority == Priority)
        && (AssigneeId is null || item.AssigneeId == AssigneeId)
        && (!IsUnassigned || (item.AssigneeId is null && item.Type != WorkItemType.Epic))
        && HasReadiness(map, item)
        && words.All(word => Contains(item.Key, word) || Contains(item.Title, word));

    private bool HasReadiness(WorkMap map, WorkMapItem item) => Readiness switch
    {
        WorkReadiness.CanStart => map.CanStart(item),
        WorkReadiness.PlannedWithoutOpenDependency =>
            item.Status == WorkItemStatus.Planned && !map.GetOpenPrerequisites(item).Any(),
        _ => true,
    };

    private static bool Contains(string text, string word) => text.Contains(word, StringComparison.OrdinalIgnoreCase);
}
