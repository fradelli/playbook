using System.Text.Json.Nodes;
using Board.Api.Roadmap;
using Board.Application.Work;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Npgsql;

namespace Board.IntegrationTests;

public sealed class RoadmapImportTests(PostgresFixture postgres)
{
    /// <summary>Every row of the import, so two copies of it are equal only when nothing changed.</summary>
    private const string ReadAll =
        """
        SELECT coalesce(string_agg(entry, E'\n' ORDER BY entry), '') FROM (
            SELECT row(t.*)::text AS entry FROM board.project t
            UNION ALL SELECT row(t.*)::text FROM board.repository t
            UNION ALL SELECT row(t.*)::text FROM board.phase t
            UNION ALL SELECT row(t.*)::text FROM board.work_item t
            UNION ALL SELECT row(t.*)::text FROM board.checklist_item t
            UNION ALL SELECT row(t.*)::text FROM board.item_link t
            UNION ALL SELECT row(t.*)::text FROM board.condition t
            UNION ALL SELECT row(t.*)::text FROM board.item_source t) AS entries
        """;

    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    [Fact]
    public async Task Import_saves_every_field_and_a_second_one_changes_nothing()
    {
        await using var factory = await postgres.CreateApiAsync();
        var (exitCode, report) = await ImportAsync(factory, CreateFile());

        Assert.True(exitCode == 0, report);
        Assert.StartsWith("# Roadmap import\n\nSaved. Commit `abc`.", report, StringComparison.Ordinal);
        Assert.Contains("| Tasks | 2 | 2 |", report, StringComparison.Ordinal);
        Assert.Contains("| Phases | 2 | 2 |", report, StringComparison.Ordinal);
        Assert.Contains("KZ-E01: READY in the roadmap, IN_PROGRESS in the board", report, StringComparison.Ordinal);
        Assert.Contains("- kaizen: Look at the logs.", report, StringComparison.Ordinal);

        await using (var scope = factory.Services.CreateAsyncScope())
        {
            var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
            var items = await context.Set<WorkItem>().ToDictionaryAsync(item => item.Key, Cancellation);
            var (epic, first, second) = (items["KZ-E01"], items["KZ-E01-T01"], items["KZ-E01-T02"]);

            Assert.Equal(3, items.Count);
            Assert.Equal((WorkItemType.Epic, null, "Half"), (epic.Type, epic.Status, epic.Result));
            Assert.Equal((WorkItemStatus.Done, null, "Ok."), (first.Status, first.Priority, first.Result));
            Assert.Equal(
                (WorkItemStatus.InProgress, WorkItemPriority.P1, epic.Id, "claude/x", "Write it."),
                (second.Status, second.Priority, second.ParentId, second.Branch, second.NextAction));
            Assert.Null(second.CreatedAt);
            Assert.Equal(1, second.Version);

            var phases = await context.Set<Phase>().OrderBy(phase => phase.Position).ToListAsync(Cancellation);
            Assert.Equal(
                [(1, "Foundation", "It opens"), (2, "Daily use", null)],
                phases.Select(phase => (phase.Position, phase.Name, phase.Milestone)));
            Assert.Equal(("Training", phases[1].Id), (epic.Area, epic.PhaseId));

            var link = Assert.Single(await context.Set<ItemLink>().ToListAsync(Cancellation));
            Assert.Equal((second.Id, first.Id), (link.FromId, link.ToId));

            var condition = Assert.Single(await context.Set<Condition>().ToListAsync(Cancellation));
            Assert.Equal((second.Id, "kz-server"), (condition.WorkItemId, condition.SourceKey));
            Assert.Equal(["docs/a.md"], condition.Evidence);
        }

        var before = await ReadAsync(factory);
        factory.Clock.Advance(TimeSpan.FromDays(1));
        (exitCode, report) = await ImportAsync(factory, CreateFile());

        Assert.Equal(0, exitCode);
        Assert.Contains("- New rows: 0\n- New items: 0\n- Changed items: 0\n", report, StringComparison.Ordinal);
        Assert.Equal(before, await ReadAsync(factory));
    }

    [Fact]
    public async Task A_phase_that_left_the_roadmap_leaves_the_database_with_its_epics()
    {
        await using var factory = await postgres.CreateApiAsync();
        var file = CreateFile();
        var gone = file["epics"]![0]!.DeepClone();
        gone["id"] = "KZ-E02";
        gone["markdown"] = "# KZ-E02 — Epic";
        file["epics"]!.AsArray().Add(gone);
        var (exitCode, report) = await ImportAsync(factory, file);
        Assert.True(exitCode == 0, report);

        file = CreateFile();
        file["projects"]![0]!["phases"]!.AsArray().RemoveAt(1);
        file["epics"]![0]!["area"] = null;
        file["epics"]![0]!["phase"] = 1;
        (exitCode, report) = await ImportAsync(factory, file);

        Assert.True(exitCode == 0, report);
        Assert.Contains("## Changed items: 1\n\n- KZ-E01\n", report, StringComparison.Ordinal);
        Assert.Contains("## Archived items: 1\n\n- KZ-E02\n", report, StringComparison.Ordinal);

        await using var scope = factory.Services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        var phase = Assert.Single(await context.Set<Phase>().ToListAsync(Cancellation));
        var epics = await context.Set<WorkItem>()
            .Where(item => item.Type == WorkItemType.Epic)
            .OrderBy(item => item.Key)
            .ToListAsync(Cancellation);
        Assert.Equal(
            [(null, phase.Id), (null, null)],
            epics.Select(epic => (epic.Area, epic.PhaseId)));
    }

    [Fact]
    public async Task Import_keeps_the_order_of_the_dependencies()
    {
        await using var factory = await postgres.CreateApiAsync();
        string[] keys = [.. Enumerable.Range(10, 20).Reverse().Select(number => $"KZ-E01-T{number}")];
        var file = CreateFile();
        var tasks = file["tasks"]!.AsArray();

        foreach (var key in keys.Order(StringComparer.Ordinal))
        {
            tasks.Add(CreateTask(key, key));
        }

        var last = CreateTask("KZ-E01-T30", "Last");
        last["dependsOn"] = new JsonArray([.. keys.Select(key => JsonValue.Create(key))]);
        tasks.Add(last);
        var (exitCode, report) = await ImportAsync(factory, file);
        Assert.True(exitCode == 0, report);

        await using var scope = factory.Services.CreateAsyncScope();
        var map = await scope.ServiceProvider.GetRequiredService<IWorkStore>().LoadMapAsync(Cancellation);
        Assert.Equal(keys, map.GetPrerequisites(map.Find("KZ-E01-T30")!).Select(item => item.Key));
    }

    [Fact]
    public async Task Another_import_updates_by_key_and_archives_what_left_the_roadmap()
    {
        await using var factory = await postgres.CreateApiAsync();
        await ImportAsync(factory, CreateFile());

        var file = CreateFile();
        var tasks = file["tasks"]!.AsArray();
        tasks.RemoveAt(0);
        tasks[0]!["dependsOn"] = new JsonArray();
        tasks[0]!["conditions"] = new JsonArray();
        tasks[0]!["markdown"] = "# Second\n\n## Subtasks\n\n- [x] Only one.";
        tasks.Add(CreateTask("KZ-E01-T03", "Third"));
        var (exitCode, report) = await ImportAsync(factory, file);

        Assert.True(exitCode == 0, report);
        Assert.Contains("## New items: 1\n\n- KZ-E01-T03\n", report, StringComparison.Ordinal);
        Assert.Contains("## Changed items: 1\n\n- KZ-E01-T02\n", report, StringComparison.Ordinal);
        Assert.Contains("## Archived items: 1\n\n- KZ-E01-T01\n", report, StringComparison.Ordinal);

        await using (var scope = factory.Services.CreateAsyncScope())
        {
            var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
            var second = await context.Set<WorkItem>().SingleAsync(item => item.Key == "KZ-E01-T02", Cancellation);
            var entry = await context.Set<ChecklistItem>()
                .SingleAsync(entry => entry.WorkItemId == second.Id, Cancellation);

            Assert.Equal(2, second.Version);
            Assert.Equal(("Only one.", true), (entry.Text, entry.IsChecked));
            Assert.False(await context.Set<ItemLink>().AnyAsync(Cancellation));
            Assert.False(await context.Set<Condition>().AnyAsync(Cancellation));
        }

        // An item that comes back is the same item.
        (exitCode, report) = await ImportAsync(factory, CreateFile());

        Assert.True(exitCode == 0, report);
        Assert.Contains("- New items: 0\n", report, StringComparison.Ordinal);
        Assert.Contains("## Archived items: 1\n\n- KZ-E01-T03\n", report, StringComparison.Ordinal);
    }

    [Fact]
    public async Task Trial_reports_the_same_and_saves_nothing()
    {
        await using var factory = await postgres.CreateApiAsync();
        var (exitCode, report) = await ImportAsync(factory, CreateFile(), "--trial");

        Assert.Equal(0, exitCode);
        Assert.Contains("Trial: nothing was saved.", report, StringComparison.Ordinal);
        Assert.Contains("| Tasks | 2 | 2 |", report, StringComparison.Ordinal);
        Assert.Equal(string.Empty, await ReadAsync(factory));
    }

    [Theory]
    [InlineData("nextAction", "PostgreSQL refuses \0 in a text", "The database refused the data")]
    [InlineData("markdown", "# Second\n\n## Subtasks\n\n- [X] Another mark.", "lost the line \"- [X] Another mark.\"")]
    [InlineData("status", "waiting", "The file cannot be read")]
    [InlineData("epic", "KZ-E09", "KZ-E01-T02 has no epic KZ-E09")]
    [InlineData("unknown", "field", "The file cannot be read")]
    public async Task A_failed_import_leaves_the_database_as_it_was(string field, string value, string message)
    {
        await using var factory = await postgres.CreateApiAsync();
        Assert.Equal(0, (await ImportAsync(factory, CreateFile())).ExitCode);
        var before = await ReadAsync(factory);

        // The first task also changes, so a part of the import would be visible.
        var file = CreateFile();
        file["tasks"]![0]!["title"] = "Another title";
        file["tasks"]![1]![field] = value;
        var (exitCode, report) = await ImportAsync(factory, file);

        Assert.Equal(1, exitCode);
        Assert.Contains("Nothing was saved", report, StringComparison.Ordinal);
        Assert.Contains(message, report, StringComparison.Ordinal);
        Assert.Equal(before, await ReadAsync(factory));
    }

    [Theory]
    [InlineData]
    [InlineData("--trial")]
    [InlineData("roadmap.json", "--trail")]
    public async Task Wrong_options_print_the_usage(params string[] options)
    {
        await using var factory = new ApiFactory();
        await using var output = new StringWriter();

        Assert.Equal(1, await ImportRoadmapCommand.RunAsync(factory.Services, options, output));
        Assert.Contains("Usage: import-roadmap <file> [--trial]", output.ToString(), StringComparison.Ordinal);
    }

    private static async Task<(int ExitCode, string Report)> ImportAsync(
        ApiFactory factory,
        JsonObject file,
        params string[] options)
    {
        var path = Path.GetTempFileName();

        try
        {
            await File.WriteAllTextAsync(path, file.ToJsonString(), Cancellation);
            await using var output = new StringWriter();
            var exitCode = await ImportRoadmapCommand.RunAsync(factory.Services, [path, .. options], output);

            return (exitCode, output.ToString());
        }
        finally
        {
            File.Delete(path);
        }
    }

    private static async Task<string> ReadAsync(ApiFactory factory)
    {
        await using var source = NpgsqlDataSource.Create(factory.Settings["Database:ConnectionString"]);
        await using var command = source.CreateCommand(ReadAll);

        return (string)(await command.ExecuteScalarAsync(Cancellation))!;
    }

    private static JsonObject CreateFile()
    {
        var first = CreateTask("KZ-E01-T01", "First");
        first["status"] = "done";
        first["priority"] = null;
        first["markdown"] = "# First\n\n## Objective\n\nGoal.\n\n## Result\n\nOk.";

        var second = CreateTask("KZ-E01-T02", "Second");
        second["status"] = "in_progress";
        second["dependsOn"] = new JsonArray("KZ-E01-T01");
        second["branch"] = "claude/x";
        second["nextAction"] = "Write it.";
        second["markdown"] =
            "# Second\n\n## Context\n\nWhy.\n\n## Subtasks\n\n- [x] One.\n- [ ] Two.\n\n## Acceptance criteria\n\n- [ ] Three.";
        second["conditions"] = new JsonArray(new JsonObject
        {
            ["id"] = "kz-server",
            ["kind"] = "manual_validation",
            ["stage"] = "completion",
            ["state"] = "pending",
            ["reason"] = "Needs a server",
            ["action"] = "Buy it",
            ["responsible"] = null,
            ["evidence"] = new JsonArray("docs/a.md"),
            ["updatedAt"] = "2026-12-20T10:00:00-03:00",
        });

        return new JsonObject
        {
            ["schemaVersion"] = 2,
            ["commit"] = "abc",
            ["projects"] = new JsonArray(new JsonObject
            {
                ["slug"] = "kaizen",
                ["prefix"] = "KZ",
                ["name"] = "Kaizen",
                ["phases"] = new JsonArray(
                    new JsonObject { ["name"] = "Foundation", ["milestone"] = "It opens" },
                    new JsonObject { ["name"] = "Daily use", ["milestone"] = null }),
            }),
            ["epics"] = new JsonArray(new JsonObject
            {
                ["id"] = "KZ-E01",
                ["project"] = "kaizen",
                ["title"] = "Epic",
                ["status"] = "ready",
                ["result"] = "Half",
                ["area"] = "Training",
                ["phase"] = 2,
                ["path"] = "e.md",
                ["markdown"] = "# KZ-E01 — Epic\n\n## Closing criteria\n\n- [ ] Works.",
                ["source"] = "source",
            }),
            ["tasks"] = new JsonArray(first, second),
            ["notes"] = new JsonArray(new JsonObject
            {
                ["project"] = "kaizen",
                ["nextAction"] = "Look at the logs.",
            }),
        };
    }

    private static JsonObject CreateTask(string id, string title) => new()
    {
        ["id"] = id,
        ["epic"] = "KZ-E01",
        ["project"] = "kaizen",
        ["repository"] = "fradelli/kaizen",
        ["title"] = title,
        ["status"] = "planned",
        ["priority"] = "p1",
        ["dependsOn"] = new JsonArray(),
        ["conditions"] = new JsonArray(),
        ["branch"] = null,
        ["nextAction"] = null,
        ["path"] = $"{id}.md",
        ["markdown"] = $"# {title}",
        ["source"] = $"source of {id}",
    };
}
