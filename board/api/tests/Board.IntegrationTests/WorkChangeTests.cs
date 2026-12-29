using System.Net;
using System.Text.Json;
using Board.Domain.Access;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Npgsql;

namespace Board.IntegrationTests;

public sealed class WorkChangeTests(PostgresFixture postgres)
{
    private static readonly string[] _statuses = ["planned", "ready", "in_progress", "blocked", "done", "cancelled"];

    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    [Fact]
    public async Task Item_without_a_pending_rule_moves_between_every_two_statuses()
    {
        await using var board = await StartAsync();

        foreach (var from in Enum.GetValues<WorkItemStatus>())
        {
            var keys = new List<string>();

            foreach (var to in _statuses)
            {
                keys.Add(await board.AddAsync(from, from.IsFinal() ? null : WorkItemPriority.P2));
            }

            foreach (var (to, key) in _statuses.Zip(keys))
            {
                var item = await board.ChangeAsync(
                    key,
                    "status",
                    new { version = 1, status = to, priority = "p1", result = "It works.", block = new { reason = "R", action = "A" } });
                var summary = item.GetProperty("summary");
                var isFinal = to is "done" or "cancelled";
                var isSame = _statuses[(int)from] == to;

                Assert.Equal(to, summary.GetProperty("status").GetString());
                Assert.Equal(isSame ? 1 : 2, summary.GetProperty("version").GetInt32());

                // Only an item that opens again takes the priority of the request.
                Assert.Equal(isFinal ? null : from.IsFinal() ? "p1" : "p2", summary.GetProperty("priority").GetString());
                Assert.Equal(isSame ? 0 : 1, (await board.ReadAsync($"work-items/{key}/history")).GetArrayLength());
            }
        }
    }

    [Fact]
    public async Task Refused_move_names_the_rule_and_changes_nothing()
    {
        await using var board = await StartAsync();
        var open = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);
        var cancelled = await board.AddAsync(WorkItemStatus.Cancelled, null);
        var waiting = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P1, dependsOn: [open, cancelled]);
        var held = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P1, condition: ConditionStage.Start);
        var unproven = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1, condition: ConditionStage.Completion);
        var template = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1, result: "Not started.");
        var story = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1, WorkItemType.Story, result: "Yes");
        var child = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1, parent: story);
        var closed = await board.AddAsync(WorkItemStatus.Done, null, dependsOn: [open]);

        (string Key, object Body, string Code, string? Keys)[] cases =
        [
            (waiting, new { version = 1, status = "ready" }, "dependencies_not_done", $"{open} {cancelled}"),
            (waiting, new { version = 1, status = "in_progress" }, "dependencies_not_done", $"{open} {cancelled}"),
            (held, new { version = 1, status = "ready" }, "start_condition_open", null),
            (held, new { version = 1, status = "in_progress" }, "start_condition_open", null),
            (open, new { version = 1, status = "blocked" }, "block_reason_needed", null),
            (open, new { version = 1, status = "done" }, "result_needed", null),
            (open, new { version = 1, status = "done", result = "  " }, "result_needed", null),
            (template, new { version = 1, status = "done" }, "result_needed", null),
            (unproven, new { version = 1, status = "done", result = "Yes" }, "completion_condition_open", null),
            (story, new { version = 1, status = "done" }, "children_not_finished", child),
            (cancelled, new { version = 1, status = "planned" }, "priority_needed", null),
            (closed, new { version = 1, status = "planned", priority = "p0" }, "dependencies_have_lower_priority", open),
            ("KZ-E01", new { version = 1, status = "done" }, "epic_follows_items", null),
        ];

        foreach (var (key, body, code, keys) in cases)
        {
            using var response = await board.TryChangeAsync(key, "status", body);
            var problem = await AccessClient.ReadAsync(response);

            Assert.Equal((HttpStatusCode.UnprocessableEntity, code), (response.StatusCode, problem.GetProperty("code").GetString()));
            Assert.Equal(keys, problem.TryGetProperty("itemKeys", out var found)
                ? string.Join(' ', found.EnumerateArray().Select(entry => entry.GetString()))
                : null);
            Assert.Equal(1, (await board.ReadAsync($"work-items/{key}")).GetProperty("summary").GetProperty("version").GetInt32());
            Assert.Equal(0, (await board.ReadAsync($"work-items/{key}/history")).GetArrayLength());
        }

        // A pending condition is already a reason.
        await board.ChangeAsync(held, "status", new { version = 1, status = "blocked" });
    }

    [Fact]
    public async Task Of_two_moves_from_the_same_version_one_succeeds_and_the_other_conflicts()
    {
        await using var board = await StartAsync();
        var key = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P1);

        var answers = await Task.WhenAll(
            board.TryChangeAsync(key, "status", new { version = 1, status = "ready" }),
            board.TryChangeAsync(key, "status", new { version = 1, status = "in_progress" }));

        try
        {
            Assert.Equal(
                [HttpStatusCode.OK, HttpStatusCode.Conflict],
                answers.Select(answer => answer.StatusCode).Order());
            await ErrorTests.AssertProblem(
                answers.Single(answer => answer.StatusCode == HttpStatusCode.Conflict),
                HttpStatusCode.Conflict,
                "version_conflict");
        }
        finally
        {
            Array.ForEach(answers, answer => answer.Dispose());
        }

        Assert.Equal(1, (await board.ReadAsync($"work-items/{key}/history")).GetArrayLength());
    }

    [Fact]
    public async Task Priority_never_leaves_an_item_waiting_for_a_less_urgent_one()
    {
        await using var board = await StartAsync();
        var last = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P3);
        var middle = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P2, dependsOn: [last]);
        var first = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P2, dependsOn: [middle]);
        var done = await board.AddAsync(WorkItemStatus.Done, null);

        await board.AssertRefusalAsync(middle, "priority", new { version = 1, priority = "p3" }, "dependents_have_higher_priority");
        await board.AssertRefusalAsync(first, "priority", new { version = 1, priority = "p0" }, "dependencies_have_lower_priority");
        await board.AssertRefusalAsync(done, "priority", new { version = 1, priority = "p1" }, "finished_has_no_priority");

        await board.ChangeAsync(first, "priority", new { version = 1, priority = "p0", raisesDependencies = true });

        foreach (var key in new[] { first, middle, last })
        {
            Assert.Equal(
                "p0",
                (await board.ReadAsync($"work-items/{key}")).GetProperty("summary").GetProperty("priority").GetString());
        }

        // The history of each raised item has the change too.
        Assert.Equal(1, (await board.ReadAsync($"work-items/{middle}/history")).GetArrayLength());
    }

    [Fact]
    public async Task Order_changes_inside_one_priority_and_stays()
    {
        await using var board = await StartAsync();
        var a = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);
        var b = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);
        var c = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);
        var d = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P0);
        Assert.Equal([d, a, b, c], await ReadOrderAsync());

        // The positions are 1, 2, and 3, so there is no room and the others move too, without a new version.
        await board.ChangeAsync(c, "order", new { version = 1, side = "before", nextTo = b });
        Assert.Equal([d, a, c, b], await ReadOrderAsync());
        await board.ChangeAsync(a, "order", new { version = 1, side = "after", nextTo = c });
        Assert.Equal([d, c, a, b], await ReadOrderAsync());
        await board.ChangeAsync(b, "order", new { version = 1, side = "before" });
        Assert.Equal([d, b, c, a], await ReadOrderAsync());
        await board.ChangeAsync(b, "order", new { version = 2, side = "after" });
        Assert.Equal([d, c, a, b], await ReadOrderAsync());

        // Already there.
        var item = await board.ChangeAsync(b, "order", new { version = 3, side = "after", nextTo = a });
        Assert.Equal(3, item.GetProperty("summary").GetProperty("version").GetInt32());

        await board.AssertRefusalAsync(d, "order", new { version = 1, side = "before", nextTo = a }, "other_priority");
        await board.AssertRefusalAsync(a, "order", new { version = 1, side = "before" }, "version_conflict", HttpStatusCode.Conflict);

        async Task<List<string>> ReadOrderAsync() =>
            [
                .. (await board.ReadAsync("board?status=ready")).GetProperty("columns")[0].GetProperty("items")
                    .EnumerateArray().Select(entry => entry.GetProperty("key").GetString()!),
            ];
    }

    [Fact]
    public async Task Place_takes_the_status_and_the_priority_with_it_in_one_change()
    {
        await using var board = await StartAsync();
        var a = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1);
        var b = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1);
        var c = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P2);
        var moved = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P2);
        var done = await board.AddAsync(WorkItemStatus.Done, null);

        await board.ChangeAsync(
            moved,
            "order",
            new { version = 1, status = "in_progress", priority = "p1", side = "after", nextTo = a });
        Assert.Equal([a, moved, b, c], await ReadOrderAsync());

        // A finished item opens again in its place.
        await board.ChangeAsync(
            done,
            "order",
            new { version = 1, status = "in_progress", priority = "p2", side = "before", nextTo = c });
        Assert.Equal([a, moved, b, done, c], await ReadOrderAsync());

        // The only item of a priority has no other one to stand next to.
        await board.ChangeAsync(c, "order", new { version = 1, priority = "p0", side = "before" });
        Assert.Equal([c, a, moved, b, done], await ReadOrderAsync());

        var change = Assert.Single((await board.ReadAsync($"work-items/{moved}/history")).EnumerateArray());
        Assert.Equal(
            ["status ready>in_progress", "priority p2>p1", $"order >after {a}"],
            change.GetProperty("changes").EnumerateArray().Select(field =>
                $"{field.GetProperty("field").GetString()} {field.GetProperty("from").GetString()}"
                + $">{field.GetProperty("to").GetString()}"));

        async Task<List<string>> ReadOrderAsync() =>
            [
                .. (await board.ReadAsync("board?status=in_progress")).GetProperty("columns")[0].GetProperty("items")
                    .EnumerateArray().Select(entry => entry.GetProperty("key").GetString()!),
            ];
    }

    [Fact]
    public async Task Refused_place_changes_nothing()
    {
        await using var board = await StartAsync();
        var first = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P2);
        var last = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);
        var waiting = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P2, dependsOn: [first]);
        var done = await board.AddAsync(WorkItemStatus.Done, null);

        (string Key, object Body, string Code)[] cases =
        [
            (waiting, new { version = 1, status = "ready", side = "after", nextTo = first }, "dependencies_not_done"),
            (waiting, new { version = 1, priority = "p1", side = "after", nextTo = last }, "dependencies_have_lower_priority"),
            (first, new { version = 1, priority = "p3", side = "after" }, "dependents_have_higher_priority"),
            (last, new { version = 1, status = "in_progress", side = "after", nextTo = first }, "other_priority"),
            (last, new { version = 1, status = "blocked", side = "after" }, "block_reason_needed"),
            (last, new { version = 1, status = "done", side = "after" }, "finished_has_no_priority"),
            (done, new { version = 1, status = "ready", side = "after" }, "priority_needed"),
        ];

        foreach (var (key, body, code) in cases)
        {
            await board.AssertRefusalAsync(key, "order", body, code);
            var summary = (await board.ReadAsync($"work-items/{key}")).GetProperty("summary");
            Assert.Equal(1, summary.GetProperty("version").GetInt32());
            Assert.Equal(0, (await board.ReadAsync($"work-items/{key}/history")).GetArrayLength());
        }

        var blocked = await board.ChangeAsync(
            last,
            "order",
            new { version = 1, status = "blocked", side = "after", block = new { reason = "No server", action = "Buy it" } });
        Assert.Equal("No server", blocked.GetProperty("conditions")[0].GetProperty("reason").GetString());

        await board.ChangeAsync(
            waiting,
            "order",
            new { version = 1, priority = "p1", side = "after", nextTo = last, raisesDependencies = true });
        Assert.Equal(
            "p1",
            (await board.ReadAsync($"work-items/{first}")).GetProperty("summary").GetProperty("priority").GetString());
    }

    [Fact]
    public async Task Of_two_places_from_the_same_version_one_succeeds_and_the_other_conflicts()
    {
        await using var board = await StartAsync();
        var key = await board.AddAsync(WorkItemStatus.Planned, WorkItemPriority.P1);
        var other = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1);

        var answers = await Task.WhenAll(
            board.TryChangeAsync(key, "order", new { version = 1, status = "ready", side = "after", nextTo = other }),
            board.TryChangeAsync(key, "order", new { version = 1, status = "in_progress", side = "before", nextTo = other }));

        try
        {
            Assert.Equal(
                [HttpStatusCode.OK, HttpStatusCode.Conflict],
                answers.Select(answer => answer.StatusCode).Order());
        }
        finally
        {
            Array.ForEach(answers, answer => answer.Dispose());
        }
    }

    [Fact]
    public async Task Details_change_together_and_only_a_working_account_receives_an_item()
    {
        await using var board = await StartAsync();
        var key = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1);
        await board.Client.CreateSignedInAsync("reader", AccountRole.Reader);

        var assignees = await board.ReadAsync("assignees");
        Assert.Equal("ana", Assert.Single(assignees.EnumerateArray()).GetProperty("username").GetString());
        await board.AssertRefusalAsync(key, "details", new { version = 1, assigneeUsername = "reader" }, "assignee_not_allowed");
        await board.AssertRefusalAsync(key, "details", new { version = 1, assigneeUsername = "nobody" }, "assignee_not_allowed");

        var item = await board.ChangeAsync(
            key,
            "details",
            new { version = 1, assigneeUsername = "ana", branch = " claude/x ", nextAction = "Write it" });
        Assert.Equal("Name of ana", item.GetProperty("summary").GetProperty("assignee").GetString());
        Assert.Equal("ana", item.GetProperty("assigneeUsername").GetString());
        Assert.Equal("claude/x", item.GetProperty("branch").GetString());

        // The same values are not a change.
        item = await board.ChangeAsync(
            key,
            "details",
            new { version = 2, assigneeUsername = "ana", branch = "claude/x", nextAction = "Write it" });
        Assert.Equal(2, item.GetProperty("summary").GetProperty("version").GetInt32());

        item = await board.ChangeAsync(key, "details", new { version = 2, nextAction = " " });
        Assert.Equal(JsonValueKind.Null, item.GetProperty("nextAction").ValueKind);
        Assert.Equal(JsonValueKind.Null, item.GetProperty("summary").GetProperty("assignee").ValueKind);
    }

    [Fact]
    public async Task History_says_who_changed_what_and_the_database_keeps_it()
    {
        await using var board = await StartAsync();
        var key = await board.AddAsync(WorkItemStatus.InProgress, WorkItemPriority.P1);
        await board.ChangeAsync(
            key,
            "status",
            new { version = 1, status = "blocked", block = new { reason = "No server", action = "Buy it" } });
        await board.ChangeAsync(key, "status", new { version = 2, status = "done", result = "Done by hand." });

        var item = await board.ReadAsync($"work-items/{key}");
        Assert.Equal("Buy it", item.GetProperty("conditions")[0].GetProperty("action").GetString());
        Assert.Equal("Done by hand.", item.GetProperty("result").GetString());

        var history = await board.ReadAsync($"work-items/{key}/history");
        Assert.Equal(
            [
                "status Name of ana: status blocked>done, priority p1>, result >Done by hand.",
                "status Name of ana: status in_progress>blocked, condition >No server",
            ],
            history.EnumerateArray().Select(entry =>
                $"{entry.GetProperty("kind").GetString()} {entry.GetProperty("actor").GetString()}: "
                + string.Join(", ", entry.GetProperty("changes").EnumerateArray().Select(change =>
                    $"{change.GetProperty("field").GetString()} {change.GetProperty("from").GetString()}"
                    + $">{change.GetProperty("to").GetString()}"))));
        Assert.True(history[0].GetProperty("createdAt").GetDateTimeOffset() > DateTimeOffset.UtcNow.AddMinutes(-5));

        await using var scope = board.Factory.Services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        var edit = await Assert.ThrowsAsync<PostgresException>(() =>
            context.Database.ExecuteSqlAsync($"UPDATE board.item_event SET kind = 'order'", Cancellation));
        var delete = await Assert.ThrowsAsync<PostgresException>(() =>
            context.Database.ExecuteSqlAsync($"DELETE FROM board.item_event", Cancellation));
        Assert.Equal(
            (PostgresErrorCodes.InsufficientPrivilege, PostgresErrorCodes.InsufficientPrivilege),
            (edit.SqlState, delete.SqlState));
    }

    [Fact]
    public async Task Archived_item_does_not_change_and_a_missing_one_answers_404()
    {
        await using var board = await StartAsync();
        var key = await board.AddAsync(WorkItemStatus.Ready, WorkItemPriority.P1, isArchived: true);

        await board.AssertRefusalAsync(key, "status", new { version = 1, status = "planned" }, "item_archived");
        await board.AssertRefusalAsync(
            "KZ-99",
            "status",
            new { version = 1, status = "planned" },
            "work_item_not_found",
            HttpStatusCode.NotFound);
    }

    private async Task<TestBoard> StartAsync()
    {
        var factory = await postgres.CreateApiAsync();
        var client = new AccessClient(factory);
        var (_, session) = await client.CreateSignedInAsync("ana", AccountRole.Member);
        var board = new TestBoard(factory, client, session);
        await board.SeedAsync();

        return board;
    }

    /// <summary>One project with one epic, and an account that can write.</summary>
    private sealed class TestBoard(ApiFactory factory, AccessClient client, string session) : IAsyncDisposable
    {
        private readonly Dictionary<string, Guid> _ids = [];
        private readonly Project _project = new(Guid.CreateVersion7(), "kaizen", "KZ", "Kaizen");

        public ApiFactory Factory => factory;

        public AccessClient Client => client;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await factory.DisposeAsync();
        }

        public async Task SeedAsync()
        {
            await SaveAsync(_project);
            await SaveAsync(Create("KZ-E01", WorkItemType.Epic, new WorkItemContent { Title = "Epic" }));
        }

        public async Task<string> AddAsync(
            WorkItemStatus status,
            WorkItemPriority? priority,
            WorkItemType type = WorkItemType.Task,
            string parent = "KZ-E01",
            string? result = null,
            ConditionStage? condition = null,
            string[]? dependsOn = null,
            bool isArchived = false)
        {
            var key = $"KZ-{_ids.Count}";
            var item = Create(key, type, new WorkItemContent
            {
                Title = $"Title of {key}",
                ParentId = _ids[parent],
                Status = status,
                Priority = priority,
                Position = _ids.Count,
                Result = result,
            });

            if (isArchived)
            {
                item.Archive(DateTimeOffset.UnixEpoch);
            }

            await SaveAsync(item);

            if (condition is { } stage)
            {
                await SaveAsync(new Condition(
                    Guid.CreateVersion7(),
                    item.Id,
                    "seed",
                    new ConditionContent(ConditionKind.Review, stage, ConditionState.Pending, "R", "A", null, null),
                    []));
            }

            foreach (var (index, other) in (dependsOn ?? []).Index())
            {
                var id = Guid.CreateVersion7(DateTimeOffset.UtcNow.AddSeconds(index));
                await SaveAsync(new ItemLink(id, item.Id, _ids[other], LinkKind.DependsOn));
            }

            return key;
        }

        public Task<HttpResponseMessage> TryChangeAsync(string key, string part, object body) =>
            client.SendAsync(HttpMethod.Put, $"/api/work-items/{key}/{part}", session, body);

        public async Task<JsonElement> ChangeAsync(string key, string part, object body)
        {
            using var response = await TryChangeAsync(key, part, body);
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            return await AccessClient.ReadAsync(response);
        }

        public async Task AssertRefusalAsync(
            string key,
            string part,
            object body,
            string code,
            HttpStatusCode status = HttpStatusCode.UnprocessableEntity)
        {
            using var response = await TryChangeAsync(key, part, body);
            await ErrorTests.AssertProblem(response, status, code);
        }

        public async Task<JsonElement> ReadAsync(string path)
        {
            using var response = await client.SendAsync(HttpMethod.Get, $"/api/{path}", session);
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            return await AccessClient.ReadAsync(response);
        }

        private WorkItem Create(string key, WorkItemType type, WorkItemContent content)
        {
            var item = new WorkItem(Guid.CreateVersion7(), key, _project.Id, type, content, DateTimeOffset.UnixEpoch);
            _ids.Add(key, item.Id);

            return item;
        }

        private async Task SaveAsync(object row)
        {
            await using var scope = factory.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
            context.Add(row);
            await context.SaveChangesAsync(Cancellation);
        }
    }
}
