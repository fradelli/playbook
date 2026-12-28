using Board.Domain.Work;

namespace Board.Application.Work;

/// <param name="Item">The item that waits for the owner.</param>
/// <param name="Conditions">Only the ones that the owner must resolve.</param>
public sealed record OwnerAction(WorkMapItem Item, IReadOnlyList<Condition> Conditions);

/// <summary>What to do next. An item can be in more than one part.</summary>
/// <param name="Map">Answers the questions about each item.</param>
/// <param name="NeedsOwner">Open items with a decision, a review, or a check that only the owner can do.</param>
/// <param name="InProgress">Items that someone started.</param>
/// <param name="CanStart">Ready, with every dependency done and every start condition resolved.</param>
/// <param name="Holding">Open items that others wait for, the ones with more dependents first.</param>
public sealed record WorkNow(
    WorkMap Map,
    IReadOnlyList<OwnerAction> NeedsOwner,
    IReadOnlyList<WorkMapItem> InProgress,
    IReadOnlyList<WorkMapItem> CanStart,
    IReadOnlyList<WorkMapItem> Holding);

public sealed class ReadNow(IWorkStore store)
{
    public async Task<WorkNow> ReadAsync(WorkQuery query, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(query);

        var map = await store.LoadMapAsync(cancellationToken);
        var conditions = await store.LoadOpenConditionsAsync(cancellationToken);
        var open = WorkOrder.ByUrgency(
            map,
            query.Filter(map).Where(item => item.Type != WorkItemType.Epic && !map.GetStatus(item).IsFinal())).ToList();

        return new WorkNow(
            map,
            [
                .. open
                    .Select(item => new OwnerAction(item, [.. conditions[item.Id].Where(IsForOwner)]))
                    .Where(action => action.Conditions.Count > 0),
            ],
            [.. open.Where(item => item.Status == WorkItemStatus.InProgress)],
            [.. open.Where(map.CanStart)],
            [.. open.Where(item => map.CountOpenDependents(item) > 0).OrderByDescending(map.CountOpenDependents)]);
    }

    // The import writes "maintainer", alone or before a name. A condition without a responsible is not for the owner.
    private static bool IsForOwner(Condition condition) =>
        condition.Kind != ConditionKind.External
        && condition.Responsible is { } responsible
        && responsible.Split(':')[0] == "maintainer";
}
