using Board.Domain.Work;

namespace Board.UnitTests;

public sealed class ProjectMapTests
{
    private readonly List<WorkMapItem> _items = [];
    private readonly List<Dependency> _dependencies = [];

    [Fact]
    public void A_prerequisite_goes_to_the_earliest_phase_that_waits_for_it()
    {
        var foundation = AddEpic("KZ-E01", phase: 3);
        var platform = AddEpic("KZ-E02", phase: 1);
        var late = AddEpic("KZ-E03", phase: 4, area: "Training");
        var early = AddEpic("KZ-E04", phase: 2, area: "Nutrition");
        var alone = AddEpic("KZ-E05", phase: 5);
        Link(late, platform);
        Link(early, platform);
        Link(platform, foundation);
        Link(foundation, late);

        var map = CreateMap();

        // The one with an area stays, even when an earlier phase waits for it.
        Assert.Equal("KZ-E01:2 KZ-E02:2 KZ-E03:4 KZ-E04:2 KZ-E05:5", Show(map));
        Assert.Equal(["Nutrition", "Training"], map.Areas);
        Assert.Contains(new Dependency(platform.Id, foundation.Id), map.Links);
        Assert.DoesNotContain(map.Links, link => link.FromId == alone.Id || link.ToId == alone.Id);
    }

    [Fact]
    public void An_epic_of_another_project_enters_only_when_this_project_waits_for_it()
    {
        var epic = AddEpic("KZ-E01", phase: 2, area: "Training");
        var needed = AddEpic("DS-E01", phase: 7, area: "Components", project: "design-system");
        var waiting = AddEpic("DS-E02", phase: 1, project: "design-system");
        AddEpic("DS-E03", phase: 1, project: "design-system");
        Link(epic, needed);
        Link(epic, needed);
        Link(waiting, epic);

        var map = CreateMap();

        Assert.Equal("KZ-E01:2 DS-E01:2", Show(map));
        Assert.Null(map.Epics[1].Area);
        Assert.Equal([new Dependency(epic.Id, needed.Id)], map.Links);
    }

    [Fact]
    public void Archived_items_leave_the_map_and_an_epic_without_a_phase_says_so()
    {
        var epic = AddEpic("KZ-E01", phase: 1, area: "Training");
        var archived = AddEpic("KZ-E02", phase: 1, area: "Old", isArchived: true);
        AddEpic("KZ-E03");
        Link(epic, archived);

        var map = CreateMap();

        Assert.Equal("KZ-E01:1 KZ-E03:", Show(map));
        Assert.Equal(["Training"], map.Areas);
        Assert.Empty(map.Links);
    }

    private static string Show(ProjectMap map) =>
        string.Join(' ', map.Epics.Select(placed => $"{placed.Epic.Key}:{placed.Phase}"));

    private ProjectMap CreateMap() => ProjectMap.Create(new WorkMap(_items, _dependencies), "kaizen");

    private void Link(WorkMapItem waiting, WorkMapItem needed) =>
        _dependencies.Add(new Dependency(AddTask(waiting).Id, AddTask(needed).Id));

    private WorkMapItem AddEpic(
        string key,
        int? phase = null,
        string? area = null,
        string project = "kaizen",
        bool isArchived = false) =>
        Add(new WorkMapItem
        {
            Id = Guid.CreateVersion7(),
            Key = key,
            Type = WorkItemType.Epic,
            Project = project,
            Title = key,
            Position = _items.Count,
            Area = area,
            Phase = phase,
            IsArchived = isArchived,
        });

    private WorkMapItem AddTask(WorkMapItem epic) =>
        Add(new WorkMapItem
        {
            Id = Guid.CreateVersion7(),
            Key = $"{epic.Key}-T{_items.Count}",
            Type = WorkItemType.Task,
            Project = epic.Project,
            Title = "Task",
            Status = WorkItemStatus.Planned,
            ParentId = epic.Id,
        });

    private WorkMapItem Add(WorkMapItem item)
    {
        _items.Add(item);

        return item;
    }
}
