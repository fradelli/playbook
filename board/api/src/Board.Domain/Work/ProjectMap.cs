namespace Board.Domain.Work;

/// <param name="Epic">An epic of the project, or one of another project that it waits for.</param>
/// <param name="Area">Null in a prerequisite, as every epic of another project is.</param>
/// <param name="Phase">The position of the phase that shows the epic. Null when nothing says it.</param>
public sealed record PlacedEpic(WorkMapItem Epic, string? Area, int? Phase);

/// <summary>Where the epics of one project go in its Map: by area and phase, with the links between them.</summary>
/// <param name="Areas">The areas in the order in which they start.</param>
/// <param name="Epics">The epics of the project by position, and then the ones of other projects.</param>
/// <param name="Links">One for each pair of epics where a task of the first waits for a task of the second.</param>
public sealed record ProjectMap(
    IReadOnlyList<string> Areas,
    IReadOnlyList<PlacedEpic> Epics,
    IReadOnlyList<Dependency> Links)
{
    /// <summary>
    /// An epic with an area stays in its phase. One without an area is a prerequisite: it goes to the earliest phase
    /// that waits for it, directly or through another prerequisite, and stays in its own phase when nothing waits.
    /// </summary>
    /// <param name="map">Every item.</param>
    /// <param name="project">The slug of the project.</param>
    public static ProjectMap Create(WorkMap map, string project)
    {
        ArgumentNullException.ThrowIfNull(map);

        var own = map.Items
            .Where(item => item.Type == WorkItemType.Epic && item.Project == project && !item.IsArchived)
            .OrderBy(epic => epic.Position)
            .ToList();
        var links = FindLinks(map, own);
        var foreign = links
            .Select(link => link.Needed)
            .Where(epic => epic.Project != project)
            .Distinct()
            .OrderBy(epic => epic.Project, StringComparer.Ordinal)
            .ThenBy(epic => epic.Position);
        List<WorkMapItem> epics = [.. own, .. foreign];
        var phases = PlaceEpics(epics, project, links);

        return new ProjectMap(
            [
                .. own.Where(epic => epic.Area is not null)
                    .OrderBy(epic => epic.Phase)
                    .Select(epic => epic.Area!)
                    .Distinct(),
            ],
            [
                .. epics.Select(epic => new PlacedEpic(
                    epic,
                    epic.Project == project ? epic.Area : null,
                    phases.TryGetValue(epic.Id, out var phase) ? phase : null)),
            ],
            [.. links.Select(link => new Dependency(link.Waiting.Id, link.Needed.Id))]);
    }

    private static List<(WorkMapItem Waiting, WorkMapItem Needed)> FindLinks(
        WorkMap map,
        IReadOnlyCollection<WorkMapItem> epics)
    {
        var ids = epics.Select(epic => epic.Id).ToHashSet();

        return
        [
            .. map.Items
                .Where(item => !item.IsArchived && ids.Contains(map.GetEpic(item).Id))
                .SelectMany(item => map.GetPrerequisites(item)
                    .Where(needed => !needed.IsArchived)
                    .Select(needed => (Waiting: map.GetEpic(item), Needed: map.GetEpic(needed))))
                .Where(link => link.Waiting.Id != link.Needed.Id && !link.Needed.IsArchived)
                .Distinct()
                .OrderBy(link => link.Needed.Key, StringComparer.Ordinal)
                .ThenBy(link => link.Waiting.Key, StringComparer.Ordinal),
        ];
    }

    private static Dictionary<Guid, int> PlaceEpics(
        IReadOnlyCollection<WorkMapItem> epics,
        string project,
        IReadOnlyCollection<(WorkMapItem Waiting, WorkMapItem Needed)> links)
    {
        var phases = epics
            .Where(epic => IsFixed(epic) && epic.Phase is not null)
            .ToDictionary(epic => epic.Id, epic => epic.Phase!.Value);
        MovePrerequisites();

        foreach (var epic in epics.Where(epic => epic.Project == project && epic.Phase is not null))
        {
            phases.TryAdd(epic.Id, epic.Phase!.Value);
        }

        MovePrerequisites();

        return phases;

        // The area and the phase of an epic of another project belong to the Map of that project.
        bool IsFixed(WorkMapItem epic) => epic.Project == project && epic.Area is not null;

        // A phase only gets earlier, so this ends.
        void MovePrerequisites()
        {
            for (var hasMoved = true; hasMoved;)
            {
                hasMoved = false;

                foreach (var (waiting, needed) in links)
                {
                    if (!IsFixed(needed)
                        && phases.TryGetValue(waiting.Id, out var phase)
                        && (!phases.TryGetValue(needed.Id, out var current) || phase < current))
                    {
                        phases[needed.Id] = phase;
                        hasMoved = true;
                    }
                }
            }
        }
    }
}
