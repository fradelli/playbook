namespace Board.Domain.Work;

/// <summary>An item without its long texts.</summary>
public sealed record WorkMapItem
{
    public required Guid Id { get; init; }

    public required string Key { get; init; }

    public required WorkItemType Type { get; init; }

    /// <summary>The slug of the project.</summary>
    public required string Project { get; init; }

    public required string Title { get; init; }

    public WorkItemStatus? Status { get; init; }

    public WorkItemPriority? Priority { get; init; }

    public int Position { get; init; }

    public Guid? ParentId { get; init; }

    /// <summary>The area of an epic. Null when it is a prerequisite.</summary>
    public string? Area { get; init; }

    /// <summary>The position of the phase of an epic, as it was written. <see cref="ProjectMap"/> may show another.</summary>
    public int? Phase { get; init; }

    public Guid? AssigneeId { get; init; }

    public string? AssigneeName { get; init; }

    public string? AssigneeUsername { get; init; }

    /// <summary>A write sends the version that it read.</summary>
    public int Version { get; init; }

    public DateTimeOffset? FinishedAt { get; init; }

    public bool IsArchived { get; init; }

    public string? Branch { get; init; }

    /// <summary>Markdown.</summary>
    public string? NextAction { get; init; }

    /// <summary>Conditions that are not resolved and stop the start.</summary>
    public int OpenStartConditions { get; init; }

    /// <summary>Conditions that are not resolved and stop the end.</summary>
    public int OpenCompletionConditions { get; init; }
}

/// <param name="FromId">The item that waits.</param>
/// <param name="ToId">The item that it depends on.</param>
public readonly record struct Dependency(Guid FromId, Guid ToId);

/// <param name="Done">Children that are done.</param>
/// <param name="Total">Children that were not cancelled.</param>
public readonly record struct WorkProgress(int Done, int Total);

/// <param name="Nodes">The item in the middle and the ones around it.</param>
/// <param name="Edges">The dependencies among <paramref name="Nodes"/>.</param>
/// <param name="Omitted">How many dependencies of <paramref name="Nodes"/> lead to an item outside them.</param>
public sealed record WorkNeighborhood(
    IReadOnlyList<WorkMapItem> Nodes,
    IReadOnlyList<Dependency> Edges,
    int Omitted);

/// <summary>Every item with its links. It knows what can start, and what waits for what.</summary>
public sealed class WorkMap
{
    private readonly Dictionary<Guid, WorkMapItem> _items;
    private readonly Dictionary<string, WorkMapItem> _itemsByKey;
    private readonly IReadOnlyList<Dependency> _dependencies;
    private readonly ILookup<Guid, WorkMapItem> _children;
    private readonly ILookup<Guid, WorkMapItem> _prerequisites;
    private readonly ILookup<Guid, WorkMapItem> _dependents;

    public WorkMap(IReadOnlyCollection<WorkMapItem> items, IReadOnlyList<Dependency> dependencies)
    {
        ArgumentNullException.ThrowIfNull(items);
        ArgumentNullException.ThrowIfNull(dependencies);

        _items = items.ToDictionary(item => item.Id);
        _itemsByKey = items.ToDictionary(item => item.Key, StringComparer.OrdinalIgnoreCase);
        _dependencies = dependencies;
        _children = items
            .Where(item => item.ParentId is not null && !item.IsArchived)
            .OrderBy(item => item.Position)
            .ToLookup(item => item.ParentId!.Value);
        _prerequisites = dependencies.ToLookup(link => link.FromId, link => _items[link.ToId]);
        _dependents = dependencies.ToLookup(link => link.ToId, link => _items[link.FromId]);
    }

    public IReadOnlyCollection<WorkMapItem> Items => _items.Values;

    public WorkMapItem? Find(string key) => _itemsByKey.GetValueOrDefault(key);

    public WorkMapItem? GetParent(WorkMapItem item) => item.ParentId is { } id ? _items[id] : null;

    /// <summary>Returns the epic of a story or of a task, and the item itself when it is an epic.</summary>
    public WorkMapItem GetEpic(WorkMapItem item)
    {
        var current = item;

        while (GetParent(current) is { } parent)
        {
            current = parent;
        }

        return current;
    }

    public IEnumerable<WorkMapItem> GetChildren(WorkMapItem item) => _children[item.Id];

    public IEnumerable<WorkMapItem> GetPrerequisites(WorkMapItem item) => _prerequisites[item.Id];

    /// <summary>The items that depend on this one, without the archived ones.</summary>
    public IEnumerable<WorkMapItem> GetDependents(WorkMapItem item) =>
        _dependents[item.Id].Where(dependent => !dependent.IsArchived);

    public WorkItemStatus GetStatus(WorkMapItem item) =>
        item.Status ?? EpicStatus.Compute([.. _children[item.Id].Select(GetStatus)]);

    /// <summary>Only a done item satisfies who depends on it. A cancelled one does not.</summary>
    public IEnumerable<WorkMapItem> GetOpenPrerequisites(WorkMapItem item) =>
        GetPrerequisites(item).Where(prerequisite => GetStatus(prerequisite) != WorkItemStatus.Done);

    public bool CanStart(WorkMapItem item) =>
        item.Status == WorkItemStatus.Ready && item.OpenStartConditions == 0 && !GetOpenPrerequisites(item).Any();

    public int CountOpenDependents(WorkMapItem item) =>
        GetDependents(item).Count(dependent => !GetStatus(dependent).IsFinal());

    /// <summary>Counts the open items that wait only for this one.</summary>
    public int CountReleases(WorkMapItem item) =>
        GetDependents(item).Count(dependent =>
            !GetStatus(dependent).IsFinal()
            && GetOpenPrerequisites(dependent).All(prerequisite => prerequisite.Id == item.Id));

    /// <summary>Counts the items at the end of each branch, so a story and its tasks do not count twice.</summary>
    public WorkProgress GetProgress(WorkMapItem item)
    {
        var statuses = GetLeaves(item)
            .Select(GetStatus)
            .Where(status => status != WorkItemStatus.Cancelled)
            .ToList();

        return new WorkProgress(statuses.Count(status => status == WorkItemStatus.Done), statuses.Count);
    }

    /// <summary>Returns the items that are at most <paramref name="levels"/> dependencies away, in any direction.</summary>
    public WorkNeighborhood GetNeighborhood(WorkMapItem center, int levels)
    {
        var included = new HashSet<Guid> { center.Id };
        var frontier = new List<WorkMapItem> { center };

        for (var level = 0; level < levels && frontier.Count > 0; level++)
        {
            frontier =
            [
                .. frontier
                    .SelectMany(item => _prerequisites[item.Id].Concat(_dependents[item.Id]))
                    .Where(item => included.Add(item.Id)),
            ];
        }

        return new WorkNeighborhood(
            [.. included.Select(id => _items[id])],
            [.. _dependencies.Where(link => included.Contains(link.FromId) && included.Contains(link.ToId))],
            _dependencies.Count(link => included.Contains(link.FromId) != included.Contains(link.ToId)));
    }

    private IEnumerable<WorkMapItem> GetLeaves(WorkMapItem item) =>
        _children[item.Id].SelectMany(child => _children.Contains(child.Id) ? GetLeaves(child) : [child]);
}
