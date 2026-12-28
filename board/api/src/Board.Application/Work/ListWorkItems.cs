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

    /// <summary>How many done and cancelled items may enter the list.</summary>
    public int FinishedLimit { get; init; }
}

/// <param name="Map">Answers the questions about each item.</param>
/// <param name="Items">What passed the filters, in the order of the work.</param>
/// <param name="Epics">The epics of <paramref name="Items"/>, by project and position.</param>
/// <param name="HiddenFinished">Finished items that passed the filters and not the limit.</param>
public sealed record WorkList(
    WorkMap Map,
    IReadOnlyList<WorkMapItem> Items,
    IReadOnlyList<WorkMapItem> Epics,
    int HiddenFinished);

public sealed class ListWorkItems(IWorkStore store)
{
    public async Task<WorkList> ListAsync(WorkQuery query, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(query);

        var map = await store.LoadMapAsync(cancellationToken);
        var words = (query.Text ?? string.Empty).Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var matches = map.Items.Where(item => !item.IsArchived && Passes(map, item, query, words)).ToList();
        var finished = matches.Where(item => map.GetStatus(item).IsFinal()).ToList();
        var shown = OrderFinished(finished).Take(query.FinishedLimit).ToList();
        List<WorkMapItem> items = [.. OrderOpen(matches.Except(finished)), .. shown];

        return new WorkList(
            map,
            items,
            [
                .. items.Select(map.GetEpic).Distinct()
                    .OrderBy(epic => epic.Project, StringComparer.Ordinal)
                    .ThenBy(epic => epic.Position),
            ],
            finished.Count - shown.Count);
    }

    private static bool Passes(WorkMap map, WorkMapItem item, WorkQuery query, string[] words) =>
        (query.Project is null || item.Project == query.Project)
        && (query.Type is null || item.Type == query.Type)
        && (query.Status is null || map.GetStatus(item) == query.Status)
        && (query.Priority is null || item.Priority == query.Priority)
        && (query.AssigneeId is null || item.AssigneeId == query.AssigneeId)
        && (!query.IsUnassigned || (item.AssigneeId is null && item.Type != WorkItemType.Epic))
        && Passes(map, item, query.Readiness)
        && words.All(word => Contains(item.Key, word) || Contains(item.Title, word));

    private static bool Passes(WorkMap map, WorkMapItem item, WorkReadiness? readiness) => readiness switch
    {
        WorkReadiness.CanStart => map.CanStart(item),
        WorkReadiness.PlannedWithoutOpenDependency =>
            item.Status == WorkItemStatus.Planned && !map.GetOpenPrerequisites(item).Any(),
        _ => true,
    };

    private static bool Contains(string text, string word) => text.Contains(word, StringComparison.OrdinalIgnoreCase);

    // An epic has no priority, so it comes after the items that have one.
    private static IEnumerable<WorkMapItem> OrderOpen(IEnumerable<WorkMapItem> items) => items
        .OrderBy(item => item.Priority is null)
        .ThenBy(item => item.Priority)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenBy(item => item.Position);

    // The end date of an imported item is unknown. Among those, the highest number is the most recent.
    private static IEnumerable<WorkMapItem> OrderFinished(IEnumerable<WorkMapItem> items) => items
        .OrderByDescending(item => item.FinishedAt ?? DateTimeOffset.MinValue)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenByDescending(item => item.Position);
}
