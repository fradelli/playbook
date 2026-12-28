using Board.Domain.Work;

namespace Board.Application.Work;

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
        var matches = query.Filter(map).ToList();
        var finished = matches.Where(item => map.GetStatus(item).IsFinal()).ToList();
        var shown = WorkOrder.ByEnd(finished).Take(query.FinishedLimit).ToList();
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

    // An epic has no priority, so it comes after the items that have one.
    private static IEnumerable<WorkMapItem> OrderOpen(IEnumerable<WorkMapItem> items) => items
        .OrderBy(item => item.Priority is null)
        .ThenBy(item => item.Priority)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenBy(item => item.Position);
}
