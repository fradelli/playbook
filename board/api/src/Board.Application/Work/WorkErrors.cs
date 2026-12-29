using Board.Application.Errors;
using Board.Domain.Work;

namespace Board.Application.Work;

public static class WorkErrors
{
    public static ApplicationError ItemNotFound { get; } =
        new(ErrorKind.NotFound, "work_item_not_found", "No item has this ID.");

    public static ApplicationError ProjectNotFound { get; } =
        new(ErrorKind.NotFound, "project_not_found", "No project has this name.");

    public static ApplicationError VersionConflict { get; } =
        new(ErrorKind.Conflict, "version_conflict", "The item changed after the caller read it.");

    public static ApplicationError ItemArchived { get; } =
        new(ErrorKind.RuleViolation, "item_archived", "An archived item does not change.");

    public static ApplicationError EpicFollowsItems { get; } =
        new(ErrorKind.RuleViolation, "epic_follows_items", "The state of an epic comes from its stories and tasks.");

    public static ApplicationError StartConditionOpen { get; } =
        new(ErrorKind.RuleViolation, "start_condition_open", "A condition still stops the start.");

    public static ApplicationError CompletionConditionOpen { get; } =
        new(ErrorKind.RuleViolation, "completion_condition_open", "A condition still stops the end.");

    public static ApplicationError BlockReasonNeeded { get; } =
        new(ErrorKind.RuleViolation, "block_reason_needed", "A blocked item needs a reason and an action.");

    public static ApplicationError ResultNeeded { get; } =
        new(ErrorKind.RuleViolation, "result_needed", "A done item needs a result.");

    public static ApplicationError PriorityNeeded { get; } =
        new(ErrorKind.RuleViolation, "priority_needed", "An open item needs a priority.");

    public static ApplicationError FinishedHasNoPriority { get; } =
        new(ErrorKind.RuleViolation, "finished_has_no_priority", "A finished item has no priority and no order.");

    public static ApplicationError OtherPriority { get; } =
        new(ErrorKind.RuleViolation, "other_priority", "The order changes only among open items of one priority.");

    public static ApplicationError AssigneeNotAllowed { get; } =
        new(ErrorKind.RuleViolation, "assignee_not_allowed", "The assignee needs an enabled account that can write.");

    public static ApplicationError DependenciesNotDone(IEnumerable<WorkMapItem> items) =>
        Refuse("dependencies_not_done", "A dependency is not done.", items);

    public static ApplicationError ChildrenNotFinished(IEnumerable<WorkMapItem> items) =>
        Refuse("children_not_finished", "A task of the story is still open.", items);

    public static ApplicationError DependentsHaveHigherPriority(IEnumerable<WorkMapItem> items) =>
        Refuse("dependents_have_higher_priority", "An item with a higher priority depends on this one.", items);

    /// <summary>The caller can repeat the change and ask to raise them too.</summary>
    public static ApplicationError DependenciesHaveLowerPriority(IEnumerable<WorkMapItem> items) =>
        Refuse("dependencies_have_lower_priority", "A dependency has a lower priority.", items);

    private static ApplicationError Refuse(string code, string message, IEnumerable<WorkMapItem> items) =>
        new(ErrorKind.RuleViolation, code, message, ItemKeys: [.. items.Select(item => item.Key)]);
}
