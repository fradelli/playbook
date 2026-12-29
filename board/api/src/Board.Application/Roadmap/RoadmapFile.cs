using Board.Domain.Work;

namespace Board.Application.Roadmap;

/// <summary>What <c>scripts/export-roadmap.mjs</c> writes. Every text uses <c>\n</c>.</summary>
/// <param name="SchemaVersion">Always 2.</param>
/// <param name="Commit">The commit of the files. It ends in <c>-dirty</c> when they had changes without a commit.</param>
/// <param name="Projects">Every project of the roadmap.</param>
/// <param name="Epics">Every epic of the roadmap.</param>
/// <param name="Tasks">Every task of the roadmap.</param>
/// <param name="Notes">Next actions of a project that belong to no task.</param>
public sealed record RoadmapFile(
    int SchemaVersion,
    string Commit,
    IReadOnlyList<RoadmapProject> Projects,
    IReadOnlyList<RoadmapEpic> Epics,
    IReadOnlyList<RoadmapTask> Tasks,
    IReadOnlyList<RoadmapNote> Notes);

/// <param name="Slug">The name of the project folder.</param>
/// <param name="Prefix">What the IDs start with.</param>
/// <param name="Name">The name that people read.</param>
/// <param name="Phases">In order. Empty when the project has no Map.</param>
public sealed record RoadmapProject(string Slug, string Prefix, string Name, IReadOnlyList<RoadmapPhase> Phases);

public sealed record RoadmapPhase(string Name, string? Milestone);

/// <param name="Id">The key of the epic.</param>
/// <param name="Project">The slug of its project.</param>
/// <param name="Title">The title in the project index.</param>
/// <param name="Status">The status in the project index, which the board computes instead.</param>
/// <param name="Result">The result column of the project index.</param>
/// <param name="Area">Null in a prerequisite, and in an epic that the Map does not place.</param>
/// <param name="Phase">The position of its phase in the project, from 1.</param>
/// <param name="Path">The file.</param>
/// <param name="Markdown">The file without its frontmatter.</param>
/// <param name="Source">The whole file.</param>
public sealed record RoadmapEpic(
    string Id,
    string Project,
    string Title,
    WorkItemStatus Status,
    string Result,
    string? Area,
    int? Phase,
    string Path,
    string Markdown,
    string Source);

public sealed record RoadmapTask(
    string Id,
    string Epic,
    string Project,
    string? Repository,
    string Title,
    WorkItemStatus Status,
    WorkItemPriority? Priority,
    IReadOnlyList<string> DependsOn,
    IReadOnlyList<RoadmapCondition> Conditions,
    string? Branch,
    string? NextAction,
    string Path,
    string Markdown,
    string Source);

public sealed record RoadmapCondition(
    string Id,
    ConditionKind Kind,
    ConditionStage Stage,
    ConditionState State,
    string Reason,
    string Action,
    string? Responsible,
    IReadOnlyList<string> Evidence,
    DateTimeOffset? UpdatedAt)
{
    public ConditionContent GetContent() =>
        new(Kind, Stage, State, Reason, Action, Responsible, UpdatedAt?.ToUniversalTime());
}

public sealed record RoadmapNote(string Project, string NextAction);
