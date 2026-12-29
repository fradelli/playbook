using System.ComponentModel.DataAnnotations;
using Board.Application.Work;
using Board.Domain.Work;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Contracts;

/// <summary>Who an item belongs to, for the account that asks.</summary>
public enum AssigneeFilter
{
    Me,
    Nobody,
}

/// <summary>The filters that every view of the work shares. One without a value lets every item pass.</summary>
public sealed record WorkFilters
{
    /// <summary>The slug of a project.</summary>
    [FromQuery(Name = "project")]
    public string? Project { get; init; }

    [FromQuery(Name = "type")]
    public WorkItemType? Type { get; init; }

    [FromQuery(Name = "status")]
    public WorkItemStatus? Status { get; init; }

    [FromQuery(Name = "priority")]
    public WorkItemPriority? Priority { get; init; }

    [FromQuery(Name = "assignee")]
    public AssigneeFilter? Assignee { get; init; }

    [FromQuery(Name = "readiness")]
    public WorkReadiness? Readiness { get; init; }

    /// <summary>Words that the ID or the title must have.</summary>
    [FromQuery(Name = "text"), MaxLength(200)]
    public string? Text { get; init; }

    /// <param name="accountId">Who asks, for the filter by assignee.</param>
    /// <param name="finishedLimit">How many finished items may enter the answer.</param>
    internal WorkQuery ToQuery(Guid accountId, int finishedLimit = 0) => new()
    {
        Project = Project,
        Type = Type,
        Status = Status,
        Priority = Priority,
        AssigneeId = Assignee == AssigneeFilter.Me ? accountId : null,
        IsUnassigned = Assignee == AssigneeFilter.Nobody,
        Readiness = Readiness,
        Text = Text,
        FinishedLimit = finishedLimit,
    };
}

internal sealed record ProjectResponse(
    [property: Required] string Slug,
    [property: Required] string Prefix,
    [property: Required] string Name)
{
    public static ProjectResponse From(Project project) => new(project.Slug, project.Prefix, project.Name);
}

/// <param name="Key">The ID that people use, such as <c>KZ-1</c>.</param>
/// <param name="Type">Epic, story, or task.</param>
/// <param name="Project">The slug of the project.</param>
/// <param name="Title">It can have inline code between backticks.</param>
/// <param name="Status">The one of an epic comes from its children.</param>
/// <param name="Priority">Null in an epic and in a finished item.</param>
/// <param name="EpicKey">Null in an epic.</param>
/// <param name="Assignee">The name of the account.</param>
/// <param name="CanStart">Ready, with every dependency done and every start condition resolved.</param>
/// <param name="WaitsFor">The dependencies that are not done.</param>
/// <param name="OpenConditions">Conditions that are not resolved.</param>
/// <param name="OpenDependents">How many open items depend on this one.</param>
/// <param name="Version">A change of the item sends it back.</param>
internal sealed record WorkItemSummaryResponse(
    [property: Required] string Key,
    [property: Required] WorkItemType Type,
    [property: Required] string Project,
    [property: Required] string Title,
    [property: Required] WorkItemStatus Status,
    WorkItemPriority? Priority,
    string? EpicKey,
    string? Assignee,
    [property: Required] bool CanStart,
    [property: Required] IReadOnlyList<string> WaitsFor,
    [property: Required] int OpenConditions,
    [property: Required] int OpenDependents,
    [property: Required] int Version)
{
    public static WorkItemSummaryResponse From(WorkMap map, WorkMapItem item)
    {
        var status = map.GetStatus(item);

        return new WorkItemSummaryResponse(
            item.Key,
            item.Type,
            item.Project,
            item.Title,
            status,
            item.Priority,
            item.Type == WorkItemType.Epic ? null : map.GetEpic(item).Key,
            item.AssigneeName,
            map.CanStart(item),
            status.IsFinal() ? [] : [.. map.GetOpenPrerequisites(item).Select(other => other.Key)],
            status.IsFinal() ? 0 : item.OpenStartConditions + item.OpenCompletionConditions,
            map.CountOpenDependents(item),
            item.Version);
    }
}

/// <param name="Key">The ID of the epic.</param>
/// <param name="Project">The slug of the project.</param>
/// <param name="Title">It can have inline code between backticks.</param>
/// <param name="Status">It comes from the children.</param>
/// <param name="Done">Children that are done, also the ones outside the filters.</param>
/// <param name="Total">Children that were not cancelled, also the ones outside the filters.</param>
internal sealed record EpicProgressResponse(
    [property: Required] string Key,
    [property: Required] string Project,
    [property: Required] string Title,
    [property: Required] WorkItemStatus Status,
    [property: Required] int Done,
    [property: Required] int Total)
{
    public static EpicProgressResponse From(WorkMap map, WorkMapItem epic)
    {
        var progress = map.GetProgress(epic);

        return new EpicProgressResponse(
            epic.Key,
            epic.Project,
            epic.Title,
            map.GetStatus(epic),
            progress.Done,
            progress.Total);
    }
}

/// <param name="Items">Open items by priority and position, and then the finished ones.</param>
/// <param name="Epics">The epics of the items, by project and position.</param>
/// <param name="HiddenFinished">Finished items that passed the filters and not the limit.</param>
internal sealed record WorkListResponse(
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> Items,
    [property: Required] IReadOnlyList<EpicProgressResponse> Epics,
    [property: Required] int HiddenFinished)
{
    public static WorkListResponse From(WorkList list) => new(
        [.. list.Items.Select(item => WorkItemSummaryResponse.From(list.Map, item))],
        [.. list.Epics.Select(epic => EpicProgressResponse.From(list.Map, epic))],
        list.HiddenFinished);
}

internal sealed record ChecklistEntryResponse(
    [property: Required] ChecklistKind Kind,
    [property: Required] string Text,
    [property: Required] bool IsChecked);

/// <param name="Kind">What is missing.</param>
/// <param name="Stage">Whether it stops the start or the end.</param>
/// <param name="State">Unknown only in imported data.</param>
/// <param name="Reason">Why the item waits.</param>
/// <param name="Action">What someone must do.</param>
/// <param name="Responsible">Who must do it.</param>
/// <param name="Evidence">Links or paths that prove the resolution.</param>
internal sealed record ConditionResponse(
    [property: Required] ConditionKind Kind,
    [property: Required] ConditionStage Stage,
    [property: Required] ConditionState State,
    [property: Required] string Reason,
    [property: Required] string Action,
    string? Responsible,
    [property: Required] IReadOnlyList<string> Evidence)
{
    public static ConditionResponse From(Condition condition) => new(
        condition.Kind,
        condition.Stage,
        condition.State,
        condition.Reason,
        condition.Action,
        condition.Responsible,
        condition.Evidence);
}

internal sealed record TaskPromptResponse(
    [property: Required] TaskPromptIntent Intent,
    [property: Required] string Text);

/// <param name="Summary">What a list shows of the item.</param>
/// <param name="Parent">Null in an epic.</param>
/// <param name="Children">The stories and tasks of an epic, or the tasks of a story.</param>
/// <param name="DependsOn">Done or not.</param>
/// <param name="Dependents">The items that depend on this one.</param>
/// <param name="Repository">Where the item is delivered, such as <c>fradelli/playbook</c>.</param>
/// <param name="AssigneeUsername">Null when the item has no assignee.</param>
/// <param name="Branch">The branch of the work.</param>
/// <param name="NextAction">Markdown.</param>
/// <param name="Objective">Markdown.</param>
/// <param name="Description">Markdown with the sections that have no field of their own.</param>
/// <param name="Result">Markdown.</param>
/// <param name="Checklist">Subtasks and criteria, in order.</param>
/// <param name="Conditions">What the item waits for besides other items.</param>
/// <param name="Prompt">The text that hands a task to an agent. Null in an epic and in a story.</param>
/// <param name="SourcePath">The Markdown file that the item came from, for the links in its texts.</param>
/// <param name="IsArchived">True when the item left the lists.</param>
internal sealed record WorkItemResponse(
    [property: Required] WorkItemSummaryResponse Summary,
    WorkItemSummaryResponse? Parent,
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> Children,
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> DependsOn,
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> Dependents,
    string? Repository,
    string? AssigneeUsername,
    string? Branch,
    string? NextAction,
    string? Objective,
    string? Description,
    string? Result,
    [property: Required] IReadOnlyList<ChecklistEntryResponse> Checklist,
    [property: Required] IReadOnlyList<ConditionResponse> Conditions,
    TaskPromptResponse? Prompt,
    string? SourcePath,
    [property: Required] bool IsArchived)
{
    public static WorkItemResponse From(WorkItemDetails details)
    {
        var (map, entry, rows, prompt) = details;
        var item = rows.Item;

        return new WorkItemResponse(
            WorkItemSummaryResponse.From(map, entry),
            map.GetParent(entry) is { } parent ? WorkItemSummaryResponse.From(map, parent) : null,
            ToSummaries(map.GetChildren(entry)),
            ToSummaries(map.GetPrerequisites(entry)),
            ToSummaries(map.GetDependents(entry)),
            rows.Repository,
            entry.AssigneeUsername,
            item.Branch,
            item.NextAction,
            item.Objective,
            item.Description,
            item.Result,
            [.. rows.Checklist.Select(line => new ChecklistEntryResponse(line.Kind, line.Text, line.IsChecked))],
            [.. rows.Conditions.Select(ConditionResponse.From)],
            prompt is null ? null : new TaskPromptResponse(prompt.Intent, prompt.Text),
            rows.SourcePath,
            entry.IsArchived);

        IReadOnlyList<WorkItemSummaryResponse> ToSummaries(IEnumerable<WorkMapItem> items) =>
            [.. items.Select(other => WorkItemSummaryResponse.From(map, other))];
    }
}

/// <param name="From">The ID of the item that must end first.</param>
/// <param name="To">The ID of the item that waits.</param>
internal sealed record DependencyResponse([property: Required] string From, [property: Required] string To);

/// <param name="Items">The item that was asked for and the ones around it.</param>
/// <param name="Dependencies">The dependencies among the items.</param>
/// <param name="Omitted">How many dependencies lead to an item that is not here.</param>
internal sealed record WorkItemDependenciesResponse(
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> Items,
    [property: Required] IReadOnlyList<DependencyResponse> Dependencies,
    [property: Required] int Omitted)
{
    public static WorkItemDependenciesResponse From(WorkItemDependencies result)
    {
        var nodes = result.Neighborhood.Nodes;
        var keys = nodes.ToDictionary(node => node.Id, node => node.Key);

        return new WorkItemDependenciesResponse(
            [.. nodes.Select(node => WorkItemSummaryResponse.From(result.Map, node))],
            [.. result.Neighborhood.Edges.Select(edge => new DependencyResponse(keys[edge.ToId], keys[edge.FromId]))],
            result.Neighborhood.Omitted);
    }
}

/// <param name="Item">The item that waits for the owner.</param>
/// <param name="Conditions">Only the ones that the owner must resolve.</param>
internal sealed record OwnerActionResponse(
    [property: Required] WorkItemSummaryResponse Item,
    [property: Required] IReadOnlyList<ConditionResponse> Conditions);

/// <param name="Item">The item that someone started.</param>
/// <param name="Branch">The branch of the work.</param>
/// <param name="NextAction">Markdown.</param>
internal sealed record WorkInProgressResponse(
    [property: Required] WorkItemSummaryResponse Item,
    string? Branch,
    string? NextAction);

/// <param name="Item">The open item that others wait for.</param>
/// <param name="Releases">How many of the others wait only for this one.</param>
internal sealed record HoldingItemResponse(
    [property: Required] WorkItemSummaryResponse Item,
    [property: Required] int Releases);

/// <param name="NeedsOwner">Open items with a decision, a review, or a check that only the owner can do.</param>
/// <param name="InProgress">Items that someone started.</param>
/// <param name="CanStart">Ready, with every dependency done and every start condition resolved.</param>
/// <param name="Holding">Open items that others wait for, the ones with more dependents first.</param>
internal sealed record WorkNowResponse(
    [property: Required] IReadOnlyList<OwnerActionResponse> NeedsOwner,
    [property: Required] IReadOnlyList<WorkInProgressResponse> InProgress,
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> CanStart,
    [property: Required] IReadOnlyList<HoldingItemResponse> Holding)
{
    public static WorkNowResponse From(WorkNow now)
    {
        return new WorkNowResponse(
            [
                .. now.NeedsOwner.Select(action => new OwnerActionResponse(
                    ToSummary(action.Item),
                    [.. action.Conditions.Select(ConditionResponse.From)])),
            ],
            [.. now.InProgress.Select(item => new WorkInProgressResponse(ToSummary(item), item.Branch, item.NextAction))],
            [.. now.CanStart.Select(ToSummary)],
            [.. now.Holding.Select(item => new HoldingItemResponse(ToSummary(item), now.Map.CountReleases(item)))]);

        WorkItemSummaryResponse ToSummary(WorkMapItem item) => WorkItemSummaryResponse.From(now.Map, item);
    }
}

/// <param name="Status">The status of every item in the column.</param>
/// <param name="Total">How many items passed the filters, also the ones that the limit left out.</param>
/// <param name="Items">By priority and position, or the latest first when they are finished.</param>
internal sealed record BoardColumnResponse(
    [property: Required] WorkItemStatus Status,
    [property: Required] int Total,
    [property: Required] IReadOnlyList<WorkItemSummaryResponse> Items);

/// <param name="Columns">In the order of the work.</param>
internal sealed record WorkBoardResponse([property: Required] IReadOnlyList<BoardColumnResponse> Columns)
{
    public static WorkBoardResponse From(WorkBoard board) => new(
        [
            .. board.Columns.Select(column => new BoardColumnResponse(
                column.Status,
                column.Total,
                [.. column.Items.Select(item => WorkItemSummaryResponse.From(board.Map, item))])),
        ]);
}

/// <param name="Position">The order of the phase, from 1.</param>
/// <param name="Name">The name of the phase.</param>
/// <param name="Milestone">What is true when the phase ends.</param>
internal sealed record PhaseResponse(
    [property: Required] int Position,
    [property: Required] string Name,
    string? Milestone);

/// <param name="Epic">An epic of the project, or one of another project that it waits for.</param>
/// <param name="Area">Null in a prerequisite.</param>
/// <param name="Phase">The position of the phase that shows the epic. Null when nothing says it.</param>
/// <param name="PassesFilters">True when the epic or one of its items passes every filter.</param>
internal sealed record MapEpicResponse(
    [property: Required] EpicProgressResponse Epic,
    string? Area,
    int? Phase,
    [property: Required] bool PassesFilters);

/// <param name="Phases">In order. Empty in a project without a Map, which then has nothing else here.</param>
/// <param name="Areas">In the order in which they start.</param>
/// <param name="Epics">The epics of the project by position, and then the ones of other projects.</param>
/// <param name="Links">One for each pair of epics with a dependency between their items.</param>
internal sealed record ProjectMapResponse(
    [property: Required] IReadOnlyList<PhaseResponse> Phases,
    [property: Required] IReadOnlyList<string> Areas,
    [property: Required] IReadOnlyList<MapEpicResponse> Epics,
    [property: Required] IReadOnlyList<DependencyResponse> Links)
{
    public static ProjectMapResponse From(WorkProjectMap result)
    {
        var (map, phases, layout, matches) = result;
        var keys = layout.Epics.ToDictionary(placed => placed.Epic.Id, placed => placed.Epic.Key);

        return new ProjectMapResponse(
            [.. phases.Select(phase => new PhaseResponse(phase.Position, phase.Name, phase.Milestone))],
            layout.Areas,
            [
                .. layout.Epics.Select(placed => new MapEpicResponse(
                    EpicProgressResponse.From(map, placed.Epic),
                    placed.Area,
                    placed.Phase,
                    matches.Contains(placed.Epic.Id))),
            ],
            [.. layout.Links.Select(link => new DependencyResponse(keys[link.ToId], keys[link.FromId]))]);
    }
}
