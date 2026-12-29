using Board.Domain.Work;

namespace Board.Application.Work;

/// <summary>The rows of one item that a list does not need.</summary>
/// <param name="Item">The item with its texts.</param>
/// <param name="Repository">Where the item is delivered, such as <c>fradelli/playbook</c>.</param>
/// <param name="SourcePath">The Markdown file that the item came from.</param>
/// <param name="Checklist">Subtasks and criteria, in order.</param>
/// <param name="Conditions">In the order in which they were recorded.</param>
public sealed record WorkItemRows(
    WorkItem Item,
    string? Repository,
    string? SourcePath,
    IReadOnlyList<ChecklistItem> Checklist,
    IReadOnlyList<Condition> Conditions);

/// <param name="Event">What changed.</param>
/// <param name="ActorName">The current name of the account.</param>
public sealed record ItemEventEntry(ItemEvent Event, string ActorName);

public interface IWorkStore
{
    /// <summary>Returns the projects in use, by name.</summary>
    Task<IReadOnlyList<Project>> ListProjectsAsync(CancellationToken cancellationToken);

    /// <summary>Returns the phases of a project in use, in order, or null when there is no such project.</summary>
    Task<IReadOnlyList<Phase>?> ListPhasesAsync(string project, CancellationToken cancellationToken);

    /// <summary>Reads every item, also the archived ones, because a dependency can point to them.</summary>
    Task<WorkMap> LoadMapAsync(CancellationToken cancellationToken);

    /// <summary>Returns the conditions that are not resolved, by item.</summary>
    Task<ILookup<Guid, Condition>> LoadOpenConditionsAsync(CancellationToken cancellationToken);

    /// <summary>Returns the history of an item, the latest change first.</summary>
    Task<IReadOnlyList<ItemEventEntry>> ListEventsAsync(Guid id, CancellationToken cancellationToken);

    Task<WorkItemRows> GetAsync(Guid id, CancellationToken cancellationToken);
}
