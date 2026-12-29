using Board.Application.Results;
using Board.Domain.Work;

namespace Board.Application.Work;

/// <param name="Map">Answers the questions about each item.</param>
/// <param name="Phases">In order. A project without phases has no epic here.</param>
/// <param name="Layout">Where each epic goes.</param>
/// <param name="Matches">The epics that pass the filters, or that have an item that passes.</param>
public sealed record WorkProjectMap(
    WorkMap Map,
    IReadOnlyList<Phase> Phases,
    ProjectMap Layout,
    IReadOnlySet<Guid> Matches);

/// <summary>Reads the epics of one project by area and phase. The filters mark epics and never take one out.</summary>
public sealed class ReadProjectMap(IWorkStore store)
{
    public async Task<Result<WorkProjectMap>> ReadAsync(
        string project,
        WorkQuery query,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(query);

        if (await store.ListPhasesAsync(project, cancellationToken) is not { } phases)
        {
            return WorkErrors.ProjectNotFound;
        }

        var map = await store.LoadMapAsync(cancellationToken);

        // The Map also shows epics of other projects, and the other filters count for them too.
        return new WorkProjectMap(
            map,
            phases,
            phases.Count > 0 ? ProjectMap.Create(map, project) : new ProjectMap([], [], []),
            (query with { Project = null }).Filter(map).Select(item => map.GetEpic(item).Id).ToHashSet());
    }
}
