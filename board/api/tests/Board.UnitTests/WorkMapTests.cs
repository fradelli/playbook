using Board.Application.Work;
using Board.Domain.Work;

namespace Board.UnitTests;

public sealed class WorkMapTests
{
    private readonly List<WorkMapItem> _items = [];
    private readonly List<Dependency> _dependencies = [];

    [Fact]
    public void A_ready_item_can_start_only_when_every_dependency_is_done_and_no_start_condition_is_open()
    {
        var epic = Add("KZ-E01", WorkItemType.Epic, null);
        var done = Add("KZ-1", status: WorkItemStatus.Done, parent: epic);
        var cancelled = Add("KZ-2", status: WorkItemStatus.Cancelled, parent: epic);
        var free = Add("KZ-3", status: WorkItemStatus.Ready, parent: epic, dependsOn: done);
        var waiting = Add("KZ-4", status: WorkItemStatus.Ready, parent: epic, dependsOn: cancelled);
        var held = Add("KZ-5", status: WorkItemStatus.Ready, parent: epic, startConditions: 1);
        var reviewed = Add("KZ-6", status: WorkItemStatus.Ready, parent: epic, completionConditions: 1);
        var planned = Add("KZ-7", status: WorkItemStatus.Planned, parent: epic);
        var map = CreateMap();

        Assert.Equal([free, reviewed], new[] { free, waiting, held, reviewed, planned }.Where(map.CanStart));
        Assert.Equal([cancelled], map.GetOpenPrerequisites(waiting));
        Assert.Equal(1, map.CountOpenDependents(done));
        Assert.Equal((1, 0), (map.CountReleases(cancelled), map.CountReleases(free)));
    }

    [Fact]
    public void Status_and_progress_of_an_epic_come_from_its_children()
    {
        var epic = Add("KZ-E01", WorkItemType.Epic, null);
        var story = Add("KZ-1", WorkItemType.Story, WorkItemStatus.InProgress, epic);
        Add("KZ-2", status: WorkItemStatus.Done, parent: story);
        var task = Add("KZ-3", status: WorkItemStatus.Ready, parent: story);
        Add("KZ-4", status: WorkItemStatus.Cancelled, parent: epic);
        Add("KZ-5", status: WorkItemStatus.Planned, parent: epic);
        Add("KZ-6", status: WorkItemStatus.Planned, parent: epic, isArchived: true);
        var map = CreateMap();

        Assert.Equal(WorkItemStatus.InProgress, map.GetStatus(epic));
        Assert.Equal(new WorkProgress(1, 3), map.GetProgress(epic));
        Assert.Equal(epic, map.GetEpic(task));
        Assert.Equal(task, map.Find("kz-3"));
    }

    [Fact]
    public void Neighborhood_grows_in_both_directions_and_survives_a_cycle()
    {
        var first = Add("KZ-1");
        var second = Add("KZ-2", dependsOn: first);
        var third = Add("KZ-3", dependsOn: second);
        var fourth = Add("KZ-4", dependsOn: third);
        _dependencies.Add(new Dependency(first.Id, fourth.Id));
        var map = CreateMap();

        var near = map.GetNeighborhood(second, 1);
        Assert.Equal([second, first, third], near.Nodes);
        Assert.Equal((2, 2), (near.Edges.Count, near.Omitted));

        var all = map.GetNeighborhood(second, 6);
        Assert.Equal((4, 4, 0), (all.Nodes.Count, all.Edges.Count, all.Omitted));
    }

    [Theory]
    [InlineData(WorkItemStatus.Ready, false, TaskPromptIntent.Start, "Vamos iniciar a tarefa")]
    [InlineData(WorkItemStatus.Ready, true, TaskPromptIntent.Verify, "Vamos verificar os pré-requisitos")]
    [InlineData(WorkItemStatus.Planned, false, TaskPromptIntent.ReviewReadiness, "Vamos revisar se a tarefa")]
    [InlineData(WorkItemStatus.InProgress, true, TaskPromptIntent.Resume, "Vamos retomar a tarefa")]
    [InlineData(WorkItemStatus.Blocked, false, TaskPromptIntent.Investigate, "Vamos investigar o bloqueio")]
    [InlineData(WorkItemStatus.Done, false, TaskPromptIntent.ReviewEvidence, "Vamos revisar as evidências")]
    public void Prompt_asks_for_what_the_state_allows(
        WorkItemStatus status,
        bool isWaiting,
        TaskPromptIntent intent,
        string opening)
    {
        var other = Add("KZ-1", status: WorkItemStatus.Planned);
        var task = Add("KZ-2", status: status, dependsOn: isWaiting ? other : null);
        var prompt = TaskPrompt.Create(CreateMap(), task, CreateRows(task));

        Assert.Equal(intent, prompt.Intent);
        Assert.StartsWith(opening, prompt.Text, StringComparison.Ordinal);
        Assert.Equal(isWaiting, prompt.Text.Contains("Dependências pendentes: KZ-1.", StringComparison.Ordinal));
    }

    [Fact]
    public void Prompt_names_each_open_condition_and_who_acts()
    {
        var task = Add("KZ-1", status: WorkItemStatus.InProgress, startConditions: 1, completionConditions: 1);
        var prompt = TaskPrompt.Create(CreateMap(), task, CreateRows(
            task,
            CreateCondition("server", ConditionStage.Start, ConditionState.Unknown, "maintainer: Ana"),
            CreateCondition("old", ConditionStage.Start, ConditionState.Resolved, null),
            CreateCondition("review", ConditionStage.Completion, ConditionState.Pending, "external")));

        Assert.Contains(
            "Condições de início a verificar:\n- server (estado desconhecido): Why. Ação: Do it. Responsável: Ana.\n\n"
            + "Condições de conclusão a verificar:\n"
            + "- review (pendente): Why. Ação: Do it. Responsável: responsável externo.\n\n",
            prompt.Text,
            StringComparison.Ordinal);
        Assert.Contains("Status no snapshot: IN_PROGRESS\n", prompt.Text + "\n", StringComparison.Ordinal);
    }

    private static Condition CreateCondition(
        string key,
        ConditionStage stage,
        ConditionState state,
        string? responsible) =>
        new(
            Guid.CreateVersion7(),
            Guid.Empty,
            key,
            new ConditionContent(ConditionKind.External, stage, state, "Why.", "Do it.", responsible, null),
            []);

    private static WorkItemRows CreateRows(WorkMapItem task, params Condition[] conditions) => new(
        new WorkItem(
            task.Id,
            task.Key,
            Guid.Empty,
            task.Type,
            new WorkItemContent { Title = task.Title, Status = task.Status },
            DateTimeOffset.UnixEpoch),
        "fradelli/kaizen",
        "a.md",
        [],
        conditions);

    private WorkMap CreateMap() => new(_items, _dependencies);

    private WorkMapItem Add(
        string key,
        WorkItemType type = WorkItemType.Task,
        WorkItemStatus? status = WorkItemStatus.Planned,
        WorkMapItem? parent = null,
        WorkMapItem? dependsOn = null,
        int startConditions = 0,
        int completionConditions = 0,
        bool isArchived = false)
    {
        var item = new WorkMapItem
        {
            Id = Guid.CreateVersion7(),
            Key = key,
            Type = type,
            Project = "kaizen",
            Title = $"Title of {key}",
            Status = status,
            ParentId = parent?.Id,
            Position = _items.Count,
            OpenStartConditions = startConditions,
            OpenCompletionConditions = completionConditions,
            IsArchived = isArchived,
        };
        _items.Add(item);

        if (dependsOn is not null)
        {
            _dependencies.Add(new Dependency(item.Id, dependsOn.Id));
        }

        return item;
    }
}
