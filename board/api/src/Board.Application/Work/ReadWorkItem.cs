using Board.Application.Results;
using Board.Domain.Work;

namespace Board.Application.Work;

/// <param name="Map">Answers the questions about the items around this one.</param>
/// <param name="Entry">The item in <paramref name="Map"/>.</param>
/// <param name="Rows">Its texts, checklist, and conditions.</param>
/// <param name="Prompt">Null in an epic and in a story.</param>
public sealed record WorkItemDetails(WorkMap Map, WorkMapItem Entry, WorkItemRows Rows, TaskPrompt? Prompt);

/// <param name="Map">Answers the questions about each item.</param>
/// <param name="Center">The item that the caller asked for.</param>
/// <param name="Neighborhood">The items around it.</param>
public sealed record WorkItemDependencies(WorkMap Map, WorkMapItem Center, WorkNeighborhood Neighborhood);

/// <param name="Events">The latest first.</param>
public sealed record WorkItemHistory(IReadOnlyList<ItemEventEntry> Events);

/// <summary>Reads one item. An archived one still opens.</summary>
public sealed class ReadWorkItem(IWorkStore store)
{
    public async Task<Result<WorkItemDetails>> GetAsync(string key, CancellationToken cancellationToken)
    {
        var map = await store.LoadMapAsync(cancellationToken);

        if (map.Find(key) is not { } entry)
        {
            return WorkErrors.ItemNotFound;
        }

        var rows = await store.GetAsync(entry.Id, cancellationToken);
        var prompt = entry.Type == WorkItemType.Task ? TaskPrompt.Create(map, entry, rows) : null;

        return new WorkItemDetails(map, entry, rows, prompt);
    }

    public async Task<Result<WorkItemHistory>> GetHistoryAsync(
        string key,
        CancellationToken cancellationToken)
    {
        var map = await store.LoadMapAsync(cancellationToken);

        return map.Find(key) is { } entry
            ? new WorkItemHistory(await store.ListEventsAsync(entry.Id, cancellationToken))
            : WorkErrors.ItemNotFound;
    }

    public async Task<Result<WorkItemDependencies>> GetDependenciesAsync(
        string key,
        int levels,
        CancellationToken cancellationToken)
    {
        var map = await store.LoadMapAsync(cancellationToken);

        return map.Find(key) is { } entry
            ? new WorkItemDependencies(map, entry, map.GetNeighborhood(entry, levels))
            : WorkErrors.ItemNotFound;
    }
}
