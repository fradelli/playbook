using Board.Domain.Work;

namespace Board.Application.Work;

/// <param name="Status">The status of every item in the column.</param>
/// <param name="Total">How many items passed the filters, also the ones that the limit left out.</param>
/// <param name="Items">In the order of the work, or the latest first when they are finished.</param>
public sealed record BoardColumn(WorkItemStatus Status, int Total, IReadOnlyList<WorkMapItem> Items);

/// <param name="Map">Answers the questions about each item.</param>
/// <param name="Columns">In the order of the work.</param>
public sealed record WorkBoard(WorkMap Map, IReadOnlyList<BoardColumn> Columns);

/// <summary>Reads the stories and tasks by status. An epic has no column, because its status comes from them.</summary>
public sealed class ReadBoard(IWorkStore store)
{
    private static readonly WorkItemStatus[] _columns =
    [
        WorkItemStatus.Planned,
        WorkItemStatus.Ready,
        WorkItemStatus.InProgress,
        WorkItemStatus.Blocked,
        WorkItemStatus.Done,
    ];

    /// <summary>Returns the column of the status in the filter, or every column except the cancelled items.</summary>
    public async Task<WorkBoard> ReadAsync(WorkQuery query, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(query);

        var map = await store.LoadMapAsync(cancellationToken);
        var items = query.Filter(map).Where(item => item.Type != WorkItemType.Epic).ToLookup(map.GetStatus);
        var statuses = query.Status is { } status ? [status] : _columns;

        return new WorkBoard(map, [.. statuses.Select(column => CreateColumn(map, column, items[column], query))]);
    }

    private static BoardColumn CreateColumn(
        WorkMap map,
        WorkItemStatus status,
        IEnumerable<WorkMapItem> items,
        WorkQuery query) =>
        new(
            status,
            items.Count(),
            status.IsFinal()
                ? [.. WorkOrder.ByEnd(items).Take(query.FinishedLimit)]
                : [.. WorkOrder.ByUrgency(map, items)]);
}
