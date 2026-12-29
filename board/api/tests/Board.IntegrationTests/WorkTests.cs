using System.Net;
using System.Text.Json;
using Board.Domain.Access;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Board.IntegrationTests;

public sealed class WorkTests(PostgresFixture postgres)
{
    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    [Theory]
    [InlineData("", "KZ-E01-T03 KZ-E01-T04 SU-E01-T01 KZ-E01-T02 SU-E01-T02 KZ-E01 SU-E01", 2)]
    [InlineData("finishedLimit=1", "KZ-E01-T03 KZ-E01-T04 SU-E01-T01 KZ-E01-T02 SU-E01-T02 KZ-E01 SU-E01 KZ-E01-T06", 1)]
    [InlineData("project=suna", "SU-E01-T01 SU-E01-T02 SU-E01", 0)]
    [InlineData("type=epic", "KZ-E01 SU-E01", 0)]
    [InlineData("status=in_progress", "KZ-E01-T02 KZ-E01", 0)]
    [InlineData("status=done", "", 1)]
    [InlineData("priority=p1", "SU-E01-T01 KZ-E01-T02", 0)]
    [InlineData("assignee=me", "KZ-E01-T04", 0)]
    [InlineData("assignee=nobody&project=kaizen", "KZ-E01-T03 KZ-E01-T02", 2)]
    [InlineData("readiness=can_start", "KZ-E01-T03", 0)]
    [InlineData("readiness=planned_without_open_dependency", "SU-E01-T02", 0)]
    [InlineData("text=kz-e01-t03", "KZ-E01-T03", 0)]
    [InlineData("text=TITLE%20t02%20kz", "KZ-E01-T02", 0)]
    [InlineData("text=100%25", "", 0)]
    public async Task List_returns_only_what_passes_every_filter(string filters, string keys, int hiddenFinished)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        // The first value of a repeated filter counts, so the case can replace the limit.
        using var response = await client.SendAsync(
            HttpMethod.Get,
            $"/api/work-items?{filters}&finishedLimit=0",
            session);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var list = await AccessClient.ReadAsync(response);

        Assert.Equal(keys, GetKeys(list.GetProperty("items")));
        Assert.Equal(hiddenFinished, list.GetProperty("hiddenFinished").GetInt32());
    }

    [Theory]
    [InlineData("", "KZ-E01-T04", "KZ-E01-T02", "KZ-E01-T03", "KZ-E01-T02:2:1 KZ-E01-T04:1:0")]
    [InlineData("project=suna", "", "", "", "")]
    [InlineData("status=done", "", "", "", "")]
    [InlineData("priority=p0", "KZ-E01-T04", "", "KZ-E01-T03", "KZ-E01-T04:1:0")]
    public async Task Now_has_four_parts_with_the_same_filters(
        string filters,
        string needsOwner,
        string inProgress,
        string canStart,
        string holding)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        var now = await ReadAsync(client, session, $"now?{filters}");
        Assert.Equal(needsOwner, GetInnerKeys(now.GetProperty("needsOwner")));
        Assert.Equal(inProgress, GetInnerKeys(now.GetProperty("inProgress")));
        Assert.Equal(canStart, GetKeys(now.GetProperty("canStart")));
        Assert.Equal(holding, string.Join(' ', now.GetProperty("holding").EnumerateArray().Select(entry =>
            $"{entry.GetProperty("item").GetProperty("key").GetString()}"
            + $":{entry.GetProperty("item").GetProperty("openDependents").GetInt32()}"
            + $":{entry.GetProperty("releases").GetInt32()}")));

        // The other condition of the item belongs to nobody, so the owner does not see it here.
        Assert.All(
            now.GetProperty("needsOwner").EnumerateArray(),
            entry => Assert.Equal("Choose it", entry.GetProperty("conditions")[0].GetProperty("action").GetString()));
        Assert.All(
            now.GetProperty("inProgress").EnumerateArray(),
            entry => Assert.Equal("claude/x", entry.GetProperty("branch").GetString()));
    }

    [Theory]
    [InlineData("", "planned:2=SU-E01-T01,SU-E01-T02 ready:2=KZ-E01-T03,KZ-E01-T04 in_progress:1=KZ-E01-T02 blocked:0= done:1=KZ-E01-T05")]
    [InlineData("finishedLimit=0&project=kaizen", "planned:0= ready:2=KZ-E01-T03,KZ-E01-T04 in_progress:1=KZ-E01-T02 blocked:0= done:1=")]
    [InlineData("status=cancelled", "cancelled:1=KZ-E01-T06")]
    [InlineData("type=epic", "planned:0= ready:0= in_progress:0= blocked:0= done:0=")]
    public async Task Board_has_one_column_for_each_status(string filters, string columns)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        var board = await ReadAsync(client, session, $"board?{filters}");

        Assert.Equal(columns, string.Join(' ', board.GetProperty("columns").EnumerateArray().Select(column =>
            $"{column.GetProperty("status").GetString()}:{column.GetProperty("total").GetInt32()}"
            + $"={GetKeys(column.GetProperty("items")).Replace(' ', ',')}")));
    }

    [Theory]
    [InlineData("", "SU-E01:Offline:2:True KZ-E01::2:True")]
    [InlineData("&priority=p2", "SU-E01:Offline:2:True KZ-E01::2:False")]
    [InlineData("&text=kz-e01-t03", "SU-E01:Offline:2:False KZ-E01::2:True")]
    public async Task Map_has_the_epics_of_a_project_and_the_ones_that_it_waits_for(string filters, string epics)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);
        await PlaceSunaAsync(factory);

        var map = await ReadAsync(client, session, $"map?project=suna{filters}");

        Assert.Equal("1:Start 2:Release", string.Join(' ', map.GetProperty("phases").EnumerateArray().Select(phase =>
            $"{phase.GetProperty("position").GetInt32()}:{phase.GetProperty("name").GetString()}")));
        Assert.Equal("Offline", Assert.Single(map.GetProperty("areas").EnumerateArray()).GetString());
        Assert.Equal(epics, string.Join(' ', map.GetProperty("epics").EnumerateArray().Select(entry =>
            $"{entry.GetProperty("epic").GetProperty("key").GetString()}:{entry.GetProperty("area").GetString()}"
            + $":{entry.GetProperty("phase").GetInt32()}:{entry.GetProperty("passesFilters").GetBoolean()}")));
        var link = Assert.Single(map.GetProperty("links").EnumerateArray());
        Assert.Equal(("KZ-E01", "SU-E01"), (link.GetProperty("from").GetString(), link.GetProperty("to").GetString()));
    }

    [Fact]
    public async Task Map_of_a_project_without_phases_is_empty_and_of_an_unknown_one_answers_404()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        var map = await ReadAsync(client, session, "map?project=kaizen");
        Assert.Equal(0, map.GetProperty("phases").GetArrayLength());
        Assert.Equal(0, map.GetProperty("epics").GetArrayLength());

        using var response = await client.SendAsync(HttpMethod.Get, "/api/map?project=other", session);
        await ErrorTests.AssertProblem(response, HttpStatusCode.NotFound, "project_not_found");
    }

    [Theory]
    [InlineData("map")]
    [InlineData("map?project=kaizen&status=waiting")]
    [InlineData("now?status=waiting")]
    [InlineData("board?finishedLimit=-1")]
    [InlineData("work-items?status=waiting")]
    [InlineData("work-items?status=2")]
    [InlineData("work-items?finishedLimit=-1")]
    [InlineData("work-items/KZ-E01-T02/dependencies?levels=7")]
    public async Task Wrong_filter_answers_400(string path)
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (_, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        using var response = await client.SendAsync(HttpMethod.Get, $"/api/{path}", session);

        await ErrorTests.AssertProblem(response, HttpStatusCode.BadRequest, "validation_error");
    }

    [Fact]
    public async Task Item_shows_its_texts_and_everything_around_it()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        var item = await ReadAsync(client, session, "work-items/kz-e01-t04");
        var summary = item.GetProperty("summary");

        Assert.Equal("KZ-E01-T04", summary.GetProperty("key").GetString());
        Assert.False(summary.GetProperty("canStart").GetBoolean());
        Assert.Equal("Name of reader", summary.GetProperty("assignee").GetString());
        Assert.Equal("KZ-E01-T02", summary.GetProperty("waitsFor")[0].GetString());
        Assert.Equal(2, summary.GetProperty("openConditions").GetInt32());
        Assert.Equal("KZ-E01", item.GetProperty("parent").GetProperty("key").GetString());
        Assert.Equal("KZ-E01-T05 KZ-E01-T02", GetKeys(item.GetProperty("dependsOn")));
        Assert.Equal("SU-E01-T01", GetKeys(item.GetProperty("dependents")));
        Assert.Equal("fradelli/kaizen", item.GetProperty("repository").GetString());
        Assert.Equal("The goal.", item.GetProperty("objective").GetString());
        Assert.Equal("Second, first", string.Join(", ", item.GetProperty("checklist").EnumerateArray()
            .Select(entry => entry.GetProperty("text").GetString())));
        Assert.Equal("Buy it", item.GetProperty("conditions")[0].GetProperty("action").GetString());
        Assert.Equal("verify", item.GetProperty("prompt").GetProperty("intent").GetString());

        var epic = await ReadAsync(client, session, "work-items/KZ-E01");
        Assert.Equal("KZ-E01-T02 KZ-E01-T03 KZ-E01-T04 KZ-E01-T05 KZ-E01-T06", GetKeys(epic.GetProperty("children")));
        Assert.Equal(JsonValueKind.Null, epic.GetProperty("prompt").ValueKind);

        // An archived item leaves the lists and still opens.
        Assert.True((await ReadAsync(client, session, "work-items/KZ-E01-T07")).GetProperty("isArchived").GetBoolean());

        using var missing = await client.SendAsync(HttpMethod.Get, "/api/work-items/KZ-E09", session);
        await ErrorTests.AssertProblem(missing, HttpStatusCode.NotFound, "work_item_not_found");
    }

    [Fact]
    public async Task Dependencies_point_from_what_ends_first_to_what_waits()
    {
        await using var factory = await postgres.CreateApiAsync();
        using var client = new AccessClient(factory);
        var (reader, session) = await client.CreateSignedInAsync("reader", AccountRole.Reader);
        await SeedAsync(factory, reader);

        var near = await ReadAsync(client, session, "work-items/KZ-E01-T02/dependencies");
        Assert.Equal("KZ-E01-T02 KZ-E01-T04 SU-E01-T01", GetKeys(near.GetProperty("items")));
        Assert.Equal(1, near.GetProperty("omitted").GetInt32());
        Assert.Equal(3, near.GetProperty("dependencies").GetArrayLength());
        var link = near.GetProperty("dependencies")[0];
        Assert.Equal("KZ-E01-T02", link.GetProperty("from").GetString());
        Assert.Equal("KZ-E01-T04", link.GetProperty("to").GetString());

        var far = await ReadAsync(client, session, "work-items/KZ-E01-T02/dependencies?levels=2");
        Assert.Equal(4, far.GetProperty("items").GetArrayLength());
        Assert.Equal(0, far.GetProperty("omitted").GetInt32());
    }

    private static async Task<JsonElement> ReadAsync(AccessClient client, string session, string path)
    {
        using var response = await client.SendAsync(HttpMethod.Get, $"/api/{path}", session);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        return await AccessClient.ReadAsync(response);
    }

    private static string GetKeys(JsonElement items) =>
        string.Join(' ', items.EnumerateArray().Select(item => item.GetProperty("key").GetString()));

    private static string GetInnerKeys(JsonElement entries) =>
        string.Join(' ', entries.EnumerateArray().Select(entry => entry.GetProperty("item").GetProperty("key").GetString()));

    /// <summary>Two projects. The fourth task depends on the fifth and on the second, and Suna depends on it and on the second.</summary>
    private static async Task SeedAsync(ApiFactory factory, Guid assignee)
    {
        await using var scope = factory.Services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        var kaizen = new Project(Guid.CreateVersion7(), "kaizen", "KZ", "Kaizen");
        var suna = new Project(Guid.CreateVersion7(), "suna", "SU", "Suna");
        var repository = new Repository(Guid.CreateVersion7(), kaizen.Id, "fradelli/kaizen");
        var epic = Create(kaizen, null, "KZ-E01", 1, null, null);
        var second = Create(kaizen, epic, "KZ-E01-T02", 2, WorkItemStatus.InProgress, WorkItemPriority.P1);
        var third = Create(kaizen, epic, "KZ-E01-T03", 3, WorkItemStatus.Ready, WorkItemPriority.P0);
        var fourth = Create(kaizen, epic, "KZ-E01-T04", 4, WorkItemStatus.Ready, WorkItemPriority.P0, repository);
        var fifth = Create(kaizen, epic, "KZ-E01-T05", 5, WorkItemStatus.Done, null);
        var sixth = Create(kaizen, epic, "KZ-E01-T06", 6, WorkItemStatus.Cancelled, null);
        var archived = Create(kaizen, epic, "KZ-E01-T07", 7, WorkItemStatus.Planned, WorkItemPriority.P0);
        archived.Archive(DateTimeOffset.UnixEpoch);
        var otherEpic = Create(suna, null, "SU-E01", 1, null, null);
        var other = Create(suna, otherEpic, "SU-E01-T01", 1, WorkItemStatus.Planned, WorkItemPriority.P1);

        var free = Create(suna, otherEpic, "SU-E01-T02", 2, WorkItemStatus.Planned, WorkItemPriority.P2);

        context.AddRange(kaizen, suna, repository);
        await context.SaveChangesAsync(Cancellation);
        context.AddRange(epic, otherEpic);
        await context.SaveChangesAsync(Cancellation);
        context.AddRange(second, third, fourth, fifth, sixth, archived, other, free);
        await context.SaveChangesAsync(Cancellation);

        foreach (var (from, to) in new[] { (fourth, fifth), (fourth, second), (other, fourth), (other, second) })
        {
            context.Add(new ItemLink(Guid.CreateVersion7(), from.Id, to.Id, LinkKind.DependsOn));
            await context.SaveChangesAsync(Cancellation);
            await Task.Delay(2, Cancellation);
        }

        context.AddRange(
            new ChecklistItem(Guid.CreateVersion7(), fourth.Id, ChecklistKind.Subtask, 1, "first", false),
            new ChecklistItem(Guid.CreateVersion7(), fourth.Id, ChecklistKind.Criterion, 0, "Second", true),
            new Condition(
                Guid.CreateVersion7(),
                fourth.Id,
                "server",
                new ConditionContent(
                    ConditionKind.External,
                    ConditionStage.Start,
                    ConditionState.Pending,
                    "Needs a server",
                    "Buy it",
                    null,
                    null),
                []),
            new Condition(
                Guid.CreateVersion7(DateTimeOffset.UtcNow.AddSeconds(1)),
                fourth.Id,
                "color",
                new ConditionContent(
                    ConditionKind.Decision,
                    ConditionStage.Start,
                    ConditionState.Pending,
                    "Needs a color",
                    "Choose it",
                    "maintainer: Ana",
                    null),
                []));
        await context.SaveChangesAsync(Cancellation);
        await context.Set<WorkItem>().Where(item => item.Id == fourth.Id).ExecuteUpdateAsync(
            update => update.SetProperty(item => item.AssigneeId, assignee),
            Cancellation);
    }

    private static async Task PlaceSunaAsync(ApiFactory factory)
    {
        await using var scope = factory.Services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        var epic = await context.Set<WorkItem>().SingleAsync(item => item.Key == "SU-E01", Cancellation);
        var release = new Phase(Guid.CreateVersion7(), epic.ProjectId, 2, "Release", null);
        context.AddRange(new Phase(Guid.CreateVersion7(), epic.ProjectId, 1, "Start", "It opens"), release);
        epic.Change(epic.GetContent() with { Area = "Offline", PhaseId = release.Id });
        await context.SaveChangesAsync(Cancellation);
    }

    private static WorkItem Create(
        Project project,
        WorkItem? parent,
        string key,
        int position,
        WorkItemStatus? status,
        WorkItemPriority? priority,
        Repository? repository = null) =>
        new(
            Guid.CreateVersion7(),
            key,
            project.Id,
            parent is null ? WorkItemType.Epic : WorkItemType.Task,
            new WorkItemContent
            {
                Title = $"Title of {key}",
                ParentId = parent?.Id,
                RepositoryId = repository?.Id,
                Status = status,
                Priority = priority,
                Position = position,
                Objective = "The goal.",
                Branch = status == WorkItemStatus.InProgress ? "claude/x" : null,
            },
            DateTimeOffset.UnixEpoch);
}
