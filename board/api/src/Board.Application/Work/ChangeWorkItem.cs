using System.Text.Json;
using Board.Application.Access;
using Board.Application.Errors;
using Board.Application.Results;
using Board.Application.Transactions;
using Board.Domain.Access;
using Board.Domain.Work;

namespace Board.Application.Work;

/// <summary>
/// Changes the state of one story or task under the rules of <c>docs/decisions/playbook-board.md</c>, and records who
/// did it. A change to the current value does nothing.
/// </summary>
public sealed class ChangeWorkItem(
    IWorkStore store,
    IWorkChangeStore changes,
    IAccountStore accounts,
    ITransaction transaction,
    TimeProvider clock)
{
    private const int PositionStep = 1024;

    public Task<Result<string>> MoveAsync(
        ChangeTarget target,
        StatusChange change,
        CancellationToken cancellationToken) =>
        ChangeAsync(
            target,
            async (map, entry, item) =>
            {
                ArgumentNullException.ThrowIfNull(change);

                if (entry.Status == change.Status)
                {
                    return null;
                }

                if (FindRefusal(map, entry, item, change) is { } refusal)
                {
                    return refusal;
                }

                var now = clock.GetUtcNow();
                var (before, result) = (item.GetContent(), change.Result?.Trim());
                var isOpen = !change.Status.IsFinal();
                var priority = item.Priority ?? change.Priority;

                // Only an item that opens again receives a priority. The other ones keep what they have.
                if (isOpen
                    && item.Priority is null
                    && await PrioritizeAsync(map, entry, priority, change.RaisesDependencies, target, cancellationToken)
                        is { } priorityRefusal)
                {
                    return priorityRefusal;
                }

                if (change.Status == WorkItemStatus.Done && !string.IsNullOrEmpty(result))
                {
                    item.RecordResult(result);
                }

                AddCondition(item, change, now);
                item.Move(change.Status, priority, now);
                Record(
                    item,
                    target,
                    ItemEventKind.Status,
                    [
                        new FieldChange(ItemField.Status, ToText(before.Status), ToText(item.Status)),
                        new FieldChange(ItemField.Priority, ToText(before.Priority), ToText(item.Priority)),
                        new FieldChange(ItemField.Result, before.Result, item.Result),
                        new FieldChange(
                            ItemField.Condition,
                            null,
                            change.Status == WorkItemStatus.Blocked ? change.Block?.Reason : null),
                    ]);

                return null;
            },
            cancellationToken);

    /// <param name="target">The item.</param>
    /// <param name="priority">The new priority.</param>
    /// <param name="raisesDependencies">Raises the open dependencies that have a lower one, instead of refusing.</param>
    /// <param name="cancellationToken">Cancels the operation.</param>
    public Task<Result<string>> PrioritizeAsync(
        ChangeTarget target,
        WorkItemPriority priority,
        bool raisesDependencies,
        CancellationToken cancellationToken) =>
        ChangeAsync(
            target,
            async (map, entry, item) =>
            {
                if (map.GetStatus(entry).IsFinal())
                {
                    return WorkErrors.FinishedHasNoPriority;
                }

                if (entry.Priority == priority)
                {
                    return null;
                }

                if (await PrioritizeAsync(map, entry, priority, raisesDependencies, target, cancellationToken)
                    is { } refusal)
                {
                    return refusal;
                }

                item.Prioritize(priority);
                Record(
                    item,
                    target,
                    ItemEventKind.Priority,
                    [new FieldChange(ItemField.Priority, ToText(entry.Priority), ToText(priority))]);

                return null;
            },
            cancellationToken);

    /// <summary>
    /// Puts an open item in its place among the ones of its priority. The status and the priority can change with it,
    /// and then either everything changes or nothing does.
    /// </summary>
    public Task<Result<string>> PlaceAsync(
        ChangeTarget target,
        OrderChange change,
        CancellationToken cancellationToken) =>
        ChangeAsync(
            target,
            async (map, entry, item) =>
            {
                ArgumentNullException.ThrowIfNull(change);

                var current = map.GetStatus(entry);
                var status = change.Status ?? current;

                if (status.IsFinal())
                {
                    return WorkErrors.FinishedHasNoPriority;
                }

                var move = new StatusChange { Status = status, Block = change.Block };

                if (status != current && FindRefusal(map, entry, item, move) is { } refusal)
                {
                    return refusal;
                }

                if ((change.Priority ?? entry.Priority) is not { } priority)
                {
                    return WorkErrors.PriorityNeeded;
                }

                if (priority != entry.Priority
                    && await PrioritizeAsync(map, entry, priority, change.RaisesDependencies, target, cancellationToken)
                        is { } priorityRefusal)
                {
                    return priorityRefusal;
                }

                var peers = WorkOrder.ByPriority(map.Items.Where(other =>
                    !other.IsArchived
                    && other.Type != WorkItemType.Epic
                    && other.Priority == priority
                    && !map.GetStatus(other).IsFinal())).ToList();
                var others = peers.Where(other => other.Id != entry.Id).ToList();
                var index = change.Side == OrderSide.Before ? 0 : others.Count;

                if (change.NextToKey is { } nextTo)
                {
                    var anchor = others.FindIndex(other =>
                        string.Equals(other.Key, nextTo, StringComparison.OrdinalIgnoreCase));

                    if (anchor < 0)
                    {
                        return WorkErrors.OtherPriority;
                    }

                    index = change.Side == OrderSide.Before ? anchor : anchor + 1;
                }

                // An item that comes from another priority is not among its peers yet.
                var staysInPlace = index == peers.IndexOf(entry);

                if (staysInPlace && status == current)
                {
                    return null;
                }

                if (status != current)
                {
                    var now = clock.GetUtcNow();
                    AddCondition(item, move, now);
                    item.Move(status, priority, now);
                }
                else
                {
                    item.Prioritize(priority);
                }

                if (!staysInPlace)
                {
                    await PlaceAsync(item, entry, others, index, cancellationToken);
                }

                var place = $"{ToText(change.Side)} {change.NextToKey?.ToUpperInvariant() ?? "all"}";
                Record(
                    item,
                    target,
                    ItemEventKind.Order,
                    [
                        new FieldChange(ItemField.Status, ToText(current), ToText(status)),
                        new FieldChange(ItemField.Priority, ToText(entry.Priority), ToText(priority)),
                        new FieldChange(
                            ItemField.Condition,
                            null,
                            status == WorkItemStatus.Blocked && status != current ? change.Block?.Reason : null),
                        new FieldChange(ItemField.Order, null, staysInPlace ? null : place),
                    ]);

                return null;
            },
            cancellationToken);

    /// <summary>Replaces the three details.</summary>
    public Task<Result<string>> EditAsync(
        ChangeTarget target,
        WorkDetails details,
        CancellationToken cancellationToken) =>
        ChangeAsync(
            target,
            async (_, entry, item) =>
            {
                ArgumentNullException.ThrowIfNull(details);

                var (id, name) = (item.AssigneeId, entry.AssigneeName);

                // The current assignee can stay after the account lost the right to write.
                if (details.AssigneeUsername != entry.AssigneeUsername)
                {
                    var account = details.AssigneeUsername is { } username
                        ? await accounts.FindAsync(username, cancellationToken)
                        : null;

                    if (details.AssigneeUsername is not null && (account is null || !CanWork(account)))
                    {
                        return WorkErrors.AssigneeNotAllowed;
                    }

                    (id, name) = (account?.Id, account?.DisplayName);
                }

                var (branch, nextAction) = (Clean(details.Branch), Clean(details.NextAction));
                List<FieldChange> fields =
                [
                    new FieldChange(ItemField.Assignee, entry.AssigneeName, name),
                    new FieldChange(ItemField.Branch, item.Branch, branch),
                    new FieldChange(ItemField.NextAction, item.NextAction, nextAction),
                ];

                if (id != item.AssigneeId || fields.Exists(IsChange))
                {
                    item.Assign(id, branch, nextAction);
                    Record(item, target, ItemEventKind.Details, fields);
                }

                return null;
            },
            cancellationToken);

    /// <summary>Returns the accounts that can receive an item, by name.</summary>
    public async Task<IReadOnlyList<Account>> ListAssigneesAsync(CancellationToken cancellationToken) =>
        [
            .. (await accounts.ListAsync(cancellationToken))
                .Where(CanWork)
                .OrderBy(account => account.DisplayName, StringComparer.OrdinalIgnoreCase)
                .ThenBy(account => account.Username, StringComparer.Ordinal),
        ];

    private Task<Result<string>> ChangeAsync(
        ChangeTarget target,
        Func<WorkMap, WorkMapItem, WorkItem, Task<ApplicationError?>> change,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(target);

        return transaction.RunAsync<Result<string>>(
            async () =>
            {
                await changes.LockAsync(cancellationToken);
                var map = await store.LoadMapAsync(cancellationToken);

                if (map.Find(target.Key) is not { } entry)
                {
                    return WorkErrors.ItemNotFound;
                }

                if (entry.IsArchived)
                {
                    return WorkErrors.ItemArchived;
                }

                if (entry.Type == WorkItemType.Epic)
                {
                    return WorkErrors.EpicFollowsItems;
                }

                if (entry.Version != target.Version)
                {
                    return WorkErrors.VersionConflict;
                }

                var item = (await changes.GetForChangeAsync([entry.Id], cancellationToken)).Single();

                return await change(map, entry, item) is { } refusal ? refusal : entry.Key;
            },
            cancellationToken);
    }

    /// <summary>Applies the rules of the status that the item enters.</summary>
    private static ApplicationError? FindRefusal(WorkMap map, WorkMapItem entry, WorkItem item, StatusChange change)
    {
        switch (change.Status)
        {
            case WorkItemStatus.Ready or WorkItemStatus.InProgress:
                var pending = map.GetOpenPrerequisites(entry).ToList();

                if (pending.Count > 0)
                {
                    return WorkErrors.DependenciesNotDone(pending);
                }

                return entry.OpenStartConditions > 0 ? WorkErrors.StartConditionOpen : null;

            case WorkItemStatus.Blocked:
                return change.Block is null && entry.OpenStartConditions + entry.OpenCompletionConditions == 0
                    ? WorkErrors.BlockReasonNeeded
                    : null;

            case WorkItemStatus.Done:
                var open = map.GetChildren(entry).Where(child => !map.GetStatus(child).IsFinal()).ToList();

                if (open.Count > 0)
                {
                    return WorkErrors.ChildrenNotFinished(open);
                }

                if (entry.OpenCompletionConditions > 0)
                {
                    return WorkErrors.CompletionConditionOpen;
                }

                return string.IsNullOrWhiteSpace(change.Result) && !item.HasResult ? WorkErrors.ResultNeeded : null;

            default:
                return null;
        }
    }

    /// <summary>
    /// Refuses a priority that would leave an open item waiting for one of lower priority. With
    /// <paramref name="raisesDependencies"/>, it raises the dependencies instead. It does not change the item itself.
    /// </summary>
    private async Task<ApplicationError?> PrioritizeAsync(
        WorkMap map,
        WorkMapItem entry,
        WorkItemPriority? priority,
        bool raisesDependencies,
        ChangeTarget target,
        CancellationToken cancellationToken)
    {
        if (priority is not { } level)
        {
            return WorkErrors.PriorityNeeded;
        }

        // P0 is the smallest value and the highest priority.
        var above = map.GetDependents(entry)
            .Where(other => !map.GetStatus(other).IsFinal() && other.Priority < level)
            .ToList();

        if (above.Count > 0)
        {
            return WorkErrors.DependentsHaveHigherPriority(above);
        }

        var below = FindDependenciesBelow(map, entry, level);

        if (below.Count > 0 && !raisesDependencies)
        {
            return WorkErrors.DependenciesHaveLowerPriority(below);
        }

        foreach (var other in await changes.GetForChangeAsync([.. below.Select(other => other.Id)], cancellationToken))
        {
            var before = ToText(other.Priority);
            other.Prioritize(level);
            Record(
                other,
                target,
                ItemEventKind.Priority,
                [new FieldChange(ItemField.Priority, before, ToText(level))]);
        }

        return null;
    }

    private static List<WorkMapItem> FindDependenciesBelow(WorkMap map, WorkMapItem entry, WorkItemPriority level)
    {
        var seen = new HashSet<Guid> { entry.Id };
        var found = new List<WorkMapItem>();
        var next = new Queue<WorkMapItem>([entry]);

        while (next.TryDequeue(out var current))
        {
            foreach (var other in map.GetPrerequisites(current).Where(other =>
                !other.IsArchived
                && other.Priority > level
                && !map.GetStatus(other).IsFinal()
                && seen.Add(other.Id)))
            {
                found.Add(other);
                next.Enqueue(other);
            }
        }

        return found;
    }

    /// <summary>Keeps why a blocked item cannot go on, and what someone must do.</summary>
    private void AddCondition(WorkItem item, StatusChange change, DateTimeOffset now)
    {
        if (change is { Status: WorkItemStatus.Blocked, Block: { } block })
        {
            changes.Add(new Condition(
                Guid.CreateVersion7(now),
                item.Id,
                sourceKey: null,
                new ConditionContent(
                    ConditionKind.External,
                    ConditionStage.Start,
                    ConditionState.Pending,
                    block.Reason,
                    block.Action,
                    Responsible: null,
                    now),
                []));
        }
    }

    /// <summary>Gives the item the position of the index among the others.</summary>
    private async Task PlaceAsync(
        WorkItem item,
        WorkMapItem entry,
        List<WorkMapItem> others,
        int index,
        CancellationToken cancellationToken)
    {
        if (others.Count == 0)
        {
            return;
        }

        if (FindPosition(others, index) is { } position)
        {
            item.PlaceAt(position);

            return;
        }

        others.Insert(index, entry);
        var positions = others.Index().ToDictionary(
            other => other.Item.Id,
            other => (other.Index + 1) * PositionStep);

        // The other items only make room, so their version stays and nobody receives a conflict.
        foreach (var other in await changes.GetForChangeAsync(positions.Keys, cancellationToken))
        {
            other.PlaceAt(positions[other.Id]);
        }
    }

    /// <summary>Returns a free position for the index, or null when the neighbors leave no room.</summary>
    private static int? FindPosition(List<WorkMapItem> others, int index)
    {
        if (index == 0)
        {
            return others[0].Position - PositionStep;
        }

        var previous = others[index - 1].Position;

        if (index == others.Count)
        {
            return previous + PositionStep;
        }

        var middle = previous + ((others[index].Position - previous) / 2);

        return middle > previous ? middle : null;
    }

    private void Record(WorkItem item, ChangeTarget target, ItemEventKind kind, IEnumerable<FieldChange> fields)
    {
        var now = clock.GetUtcNow();
        item.MarkChanged(now);
        changes.Add(new ItemEvent(
            Guid.CreateVersion7(now),
            item.Id,
            target.ActorId,
            kind,
            [.. fields.Where(IsChange)],
            now));
    }

    private static bool IsChange(FieldChange field) => field.From != field.To;

    private static bool CanWork(Account account) => account.IsEnabled && account.Role >= AccountRole.Member;

    private static string? Clean(string? text) => string.IsNullOrWhiteSpace(text) ? null : text.Trim();

    private static string? ToText<T>(T? value)
        where T : struct, Enum =>
        value is { } known ? ToText(known) : null;

    private static string ToText<T>(T value)
        where T : struct, Enum =>
        JsonNamingPolicy.SnakeCaseLower.ConvertName(value.ToString());
}
