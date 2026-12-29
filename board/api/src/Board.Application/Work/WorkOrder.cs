using Board.Domain.Work;

namespace Board.Application.Work;

internal static class WorkOrder
{
    /// <summary>What to do first: by priority, then what can start, and then what holds more items.</summary>
    public static IEnumerable<WorkMapItem> ByUrgency(WorkMap map, IEnumerable<WorkMapItem> items) => items
        .OrderBy(item => item.Priority is null)
        .ThenBy(item => item.Priority)
        .ThenByDescending(map.CanStart)
        .ThenByDescending(map.CountOpenDependents)
        .ThenBy(item => item.Position)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenBy(item => item.Key, StringComparer.Ordinal);

    /// <summary>The order that people choose. An epic has no priority, so it comes after the items that have one.</summary>
    public static IOrderedEnumerable<WorkMapItem> ByPriority(IEnumerable<WorkMapItem> items) => items
        .OrderBy(item => item.Priority is null)
        .ThenBy(item => item.Priority)
        .ThenBy(item => item.Position)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenBy(item => item.Key, StringComparer.Ordinal);

    /// <summary>
    /// The latest first. The end date of an imported item is unknown. Among those, the highest number comes first.
    /// </summary>
    public static IEnumerable<WorkMapItem> ByEnd(IEnumerable<WorkMapItem> items) => items
        .OrderByDescending(item => item.FinishedAt ?? DateTimeOffset.MinValue)
        .ThenBy(item => item.Project, StringComparer.Ordinal)
        .ThenByDescending(item => item.Position);
}
