using Board.Domain.Work;

namespace Board.Application.Roadmap;

/// <param name="Rule">What the server will ask for.</param>
/// <param name="Items">What breaks it, one line for each item.</param>
public sealed record RuleFinding(string Rule, IReadOnlyList<string> Items);

/// <summary>Lists the data that breaks a rule of the section "Rules the server keeps", and changes nothing.</summary>
public static class RoadmapRules
{
    public static IReadOnlyList<RuleFinding> Check(RoadmapFile file)
    {
        ArgumentNullException.ThrowIfNull(file);

        var tasks = file.Tasks.ToDictionary(task => task.Id);

        return
        [
            new("The status of an epic comes from its tasks", [.. FindEpicStatuses(file)]),
            new(
                "A task is READY or IN_PROGRESS only when every dependency is DONE",
                [.. file.Tasks
                    .Where(IsStarted)
                    .Select(task => (task, open: task.DependsOn
                        .Where(id => tasks[id].Status != WorkItemStatus.Done)
                        .Select(id => $"{id} ({Show(tasks[id].Status)})")
                        .ToList()))
                    .Where(found => found.open.Count > 0)
                    .Select(found => $"{Show(found.task)} waits for {string.Join(", ", found.open)}")]),
            new(
                "A task is READY or IN_PROGRESS only when no condition stops its start",
                [.. file.Tasks
                    .Where(IsStarted)
                    .SelectMany(task => GetOpenConditions(task, ConditionStage.Start)
                        .Select(condition => $"{Show(task)}: {condition.Reason} ({ShowCode(condition.State)})"))]),
            new(
                "A BLOCKED task has a pending condition",
                [.. file.Tasks
                    .Where(task => task.Status == WorkItemStatus.Blocked)
                    .Where(task => task.Conditions.All(condition => condition.State != ConditionState.Pending))
                    .Select(task => task.Id)]),
            new(
                "A DONE task has a result and no condition that stops its end",
                [.. file.Tasks
                    .Where(task => task.Status == WorkItemStatus.Done)
                    .Where(task => !HasResult(task) || GetOpenConditions(task, ConditionStage.Completion).Any())
                    .Select(task => task.Id)]),
            new(
                "Warning only: a DONE task has an unchecked criterion",
                [.. file.Tasks
                    .Where(task => task.Status == WorkItemStatus.Done)
                    .Select(task => (task.Id, Count: ItemText.Split(WorkItemType.Task, task.Markdown).Checklist
                        .Count(entry => entry is { Kind: ChecklistKind.Criterion, IsChecked: false })))
                    .Where(found => found.Count > 0)
                    .Select(found => $"{found.Id}: {found.Count}")]),
            new(
                "An open task has a priority, and a finished one has none",
                [.. file.Tasks.Where(task => task.Status.IsFinal() == task.Priority is not null).Select(Show)]),
            new(
                "An open task never depends on an open task of lower priority",
                [.. file.Tasks
                    .Where(task => !task.Status.IsFinal())
                    .SelectMany(task => task.DependsOn
                        .Select(id => tasks[id])
                        .Where(other => !other.Status.IsFinal() && other.Priority > task.Priority)
                        .Select(other => $"{task.Id} ({task.Priority}) depends on {other.Id} ({other.Priority})"))]),
            new("Dependencies have no cycle", [.. FindCycleMembers(tasks)]),
        ];
    }

    /// <summary>Writes a status as the roadmap does, such as <c>IN_PROGRESS</c>.</summary>
    public static string Show(WorkItemStatus status) =>
        status == WorkItemStatus.InProgress ? "IN_PROGRESS" : status.ToString().ToUpperInvariant();

    private static IEnumerable<string> FindEpicStatuses(RoadmapFile file)
    {
        var statuses = file.Tasks.ToLookup(task => task.Epic, task => task.Status);

        return file.Epics
            .Select(epic => (epic, computed: EpicStatus.Compute([.. statuses[epic.Id]])))
            .Where(found => found.epic.Status != found.computed)
            .Select(found =>
                $"{found.epic.Id}: {Show(found.epic.Status)} in the roadmap, {Show(found.computed)} in the board");
    }

    /// <summary>Removes, again and again, the tasks that depend on nothing left. What stays waits for a cycle.</summary>
    private static List<string> FindCycleMembers(Dictionary<string, RoadmapTask> tasks)
    {
        var left = tasks.Keys.ToHashSet();

        while (left.RemoveWhere(id => !tasks[id].DependsOn.Any(left.Contains)) > 0)
        {
        }

        return [.. left.Order(StringComparer.Ordinal)];
    }

    private static bool IsStarted(RoadmapTask task) =>
        task.Status is WorkItemStatus.Ready or WorkItemStatus.InProgress;

    private static IEnumerable<RoadmapCondition> GetOpenConditions(RoadmapTask task, ConditionStage stage) =>
        task.Conditions.Where(condition => condition.Stage == stage && condition.State != ConditionState.Resolved);

    private static bool HasResult(RoadmapTask task) =>
        ItemText.Split(WorkItemType.Task, task.Markdown).Result is { Length: > 0 } result
        && !result.StartsWith("Not started", StringComparison.Ordinal);

    private static string Show(RoadmapTask task) => $"{task.Id} ({Show(task.Status)})";

    private static string ShowCode(ConditionState state) => state.ToString().ToLowerInvariant();
}
