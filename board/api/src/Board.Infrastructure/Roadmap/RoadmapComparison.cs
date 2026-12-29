using Board.Application.Roadmap;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Roadmap;

/// <summary>Reads the database again and compares every imported value with the file.</summary>
internal static class RoadmapComparison
{
    public static async Task<(IReadOnlyList<ImportCount> Counts, IReadOnlyList<string> Differences)> CompareAsync(
        BoardDbContext context,
        RoadmapFile file,
        CancellationToken cancellationToken)
    {
        var projects = await context.Set<Project>().AsNoTracking()
            .ToDictionaryAsync(project => project.Id, cancellationToken);
        var phases = (await context.Set<Phase>().AsNoTracking()
                .OrderBy(phase => phase.Position)
                .ToListAsync(cancellationToken))
            .ToLookup(phase => projects[phase.ProjectId].Slug);
        var phasePositions = phases.SelectMany(group => group).ToDictionary(phase => phase.Id, phase => phase.Position);
        var repositories = await context.Set<Repository>().AsNoTracking()
            .ToDictionaryAsync(repository => repository.Id, repository => repository.FullName, cancellationToken);
        var sources = await context.Set<ItemSource>().AsNoTracking()
            .ToDictionaryAsync(source => source.WorkItemId, cancellationToken);
        var allItems = await context.Set<WorkItem>().AsNoTracking().ToListAsync(cancellationToken);
        var keys = allItems.ToDictionary(item => item.Id, item => item.Key);
        var items = allItems.Where(item => item.ArchivedAt is null && sources.ContainsKey(item.Id)).ToList();
        var itemIds = items.Select(item => item.Id).ToHashSet();
        var checklists = (await context.Set<ChecklistItem>().AsNoTracking()
                .OrderBy(entry => entry.Position)
                .ToListAsync(cancellationToken))
            .Where(entry => itemIds.Contains(entry.WorkItemId))
            .ToLookup(entry => entry.WorkItemId);
        var links = (await context.Set<ItemLink>().AsNoTracking()
                .Where(link => link.Kind == LinkKind.DependsOn)
                .ToListAsync(cancellationToken))
            .Where(link => itemIds.Contains(link.FromId))
            .ToLookup(link => link.FromId, link => keys[link.ToId]);
        var conditions = (await context.Set<Condition>().AsNoTracking()
                .Where(condition => condition.SourceKey != null)
                .ToListAsync(cancellationToken))
            .Where(condition => itemIds.Contains(condition.WorkItemId))
            .ToLookup(condition => condition.WorkItemId);

        var differences = new List<string>();
        var byKey = items.ToDictionary(item => item.Key);

        foreach (var project in file.Projects)
        {
            Check(
                project.Slug,
                "phases",
                string.Join('\n', project.Phases.Select((phase, index) => $"{index + 1} {phase}")),
                string.Join('\n', phases[project.Slug].Select(phase =>
                    $"{phase.Position} {new RoadmapPhase(phase.Name, phase.Milestone)}")));
        }

        foreach (var epic in file.Epics)
        {
            Compare(epic.Id, WorkItemType.Epic, epic.Project, epic.Title, epic.Path, epic.Markdown, epic.Source, item =>
            {
                Check(epic.Id, "result", epic.Result, item.Result);
                Check(epic.Id, "area", epic.Area, item.Area);
                Check(epic.Id, "phase", epic.Phase, item.PhaseId is { } phase ? phasePositions[phase] : null);
            });
        }

        foreach (var task in file.Tasks)
        {
            Compare(task.Id, WorkItemType.Task, task.Project, task.Title, task.Path, task.Markdown, task.Source, item =>
            {
                Check(task.Id, "epic", task.Epic, item.ParentId is { } parent ? keys[parent] : null);
                Check(
                    task.Id,
                    "repository",
                    task.Repository,
                    item.RepositoryId is { } repository ? repositories[repository] : null);
                Check(task.Id, "status", task.Status, item.Status);
                Check(task.Id, "priority", task.Priority, item.Priority);
                Check(task.Id, "branch", task.Branch, item.Branch);
                Check(task.Id, "next action", task.NextAction, item.NextAction);
                Check(task.Id, "dependencies", Sort(task.DependsOn.Distinct()), Sort(links[item.Id]));
                Check(
                    task.Id,
                    "conditions",
                    Sort(task.Conditions.Select(condition =>
                        Show(condition.Id, condition.GetContent(), condition.Evidence))),
                    Sort(conditions[item.Id].Select(condition =>
                        Show(condition.SourceKey!, condition.GetContent(), condition.Evidence))));
            });
        }

        differences.AddRange(byKey.Keys
            .Except(file.Epics.Select(epic => epic.Id))
            .Except(file.Tasks.Select(task => task.Id))
            .Select(key => $"{key}: only in the database"));

        var texts = file.Epics.Select(epic => ItemText.Split(WorkItemType.Epic, epic.Markdown))
            .Concat(file.Tasks.Select(task => ItemText.Split(WorkItemType.Task, task.Markdown)))
            .SelectMany(text => text.Checklist)
            .ToList();
        var rows = checklists.SelectMany(group => group).ToList();
        IReadOnlyList<ImportCount> counts =
        [
            new("Projects", file.Projects.Count, projects.Count),
            new("Phases", file.Projects.Sum(project => project.Phases.Count), phasePositions.Count),
            new("Epics", file.Epics.Count, items.Count(item => item.Type == WorkItemType.Epic)),
            new("Tasks", file.Tasks.Count, items.Count(item => item.Type == WorkItemType.Task)),
            new(
                "Epics with an area",
                file.Epics.Count(epic => epic.Area is not null),
                items.Count(item => item.Area is not null)),
            new("Dependencies", file.Tasks.Sum(task => task.DependsOn.Distinct().Count()), links.Sum(group => group.Count())),
            new("Conditions", file.Tasks.Sum(task => task.Conditions.Count), conditions.Sum(group => group.Count())),
            new("Subtasks", CountEntries(ChecklistKind.Subtask), CountRows(ChecklistKind.Subtask)),
            new("Criteria", CountEntries(ChecklistKind.Criterion), CountRows(ChecklistKind.Criterion)),
            new("Checked boxes", texts.Count(entry => entry.IsChecked), rows.Count(entry => entry.IsChecked)),
        ];

        return (counts, differences);

        int CountEntries(ChecklistKind kind) => texts.Count(entry => entry.Kind == kind);

        int CountRows(ChecklistKind kind) => rows.Count(entry => entry.Kind == kind);

        void Compare(
            string key,
            WorkItemType type,
            string project,
            string title,
            string path,
            string markdown,
            string source,
            Action<WorkItem> compareFields)
        {
            if (!byKey.TryGetValue(key, out var item))
            {
                differences.Add($"{key}: not in the database");

                return;
            }

            Check(key, "type", type, item.Type);
            Check(key, "project", project, projects[item.ProjectId].Slug);
            Check(key, "title", title, item.Title);
            Check(key, "path", path, sources[item.Id].Path);
            Check(key, "original file", source, sources[item.Id].Markdown);
            compareFields(item);

            var stored = new ItemText(
                item.Objective,
                item.Description,
                type == WorkItemType.Epic ? null : item.Result,
                [.. checklists[item.Id]
                    .Select(entry => new ChecklistEntry(entry.Kind, entry.Text, entry.IsChecked))]);
            differences.AddRange(ItemText.FindMissingLines(markdown, stored.Join(type, key, title))
                .Select(line => $"{key}: lost the line \"{line}\""));
        }

        void Check<T>(string key, string field, T expected, T actual)
        {
            if (!EqualityComparer<T>.Default.Equals(expected, actual))
            {
                differences.Add($"{key}: {field} differs");
            }
        }
    }

    private static string Sort(IEnumerable<string> values) =>
        string.Join('\n', values.Order(StringComparer.Ordinal));

    private static string Show(string key, ConditionContent content, IReadOnlyList<string> evidence) =>
        $"{key} {content} {string.Join(' ', evidence)}";
}
