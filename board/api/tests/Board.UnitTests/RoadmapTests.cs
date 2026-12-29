using Board.Application.Roadmap;
using Board.Domain.Work;

namespace Board.UnitTests;

public sealed class RoadmapTests
{
    private const string FullTask =
        """
        # Title

        Text before the first section.

        ## Objective

        One line.

        ## Context

        ```markdown
        ## Not a section
        ```

        ## Subtasks

        Text among the items.

        - [x] First.
          Its second line.
        - [ ] Second.

        ## Acceptance criteria

        - [ ] Third.

        ## Result

        Delivered.

        ## Result

        A second section with the same name.
        """;

    [Fact]
    public void Text_is_split_into_fields_and_nothing_is_lost()
    {
        var markdown = FullTask.ReplaceLineEndings("\n");
        var text = ItemText.Split(WorkItemType.Task, markdown);

        Assert.Equal("One line.", text.Objective);
        Assert.Equal("Delivered.", text.Result);
        Assert.Equal(
            [
                new(ChecklistKind.Subtask, "First.\n  Its second line.", true),
                new(ChecklistKind.Subtask, "Second.", false),
                new(ChecklistKind.Criterion, "Third.", false),
            ],
            text.Checklist);
        Assert.StartsWith("Text before the first section.\n\n## Context", text.Description, StringComparison.Ordinal);
        Assert.Contains("## Not a section", text.Description, StringComparison.Ordinal);
        Assert.Contains("## Subtasks\n\nText among the items.", text.Description, StringComparison.Ordinal);
        Assert.EndsWith("A second section with the same name.", text.Description, StringComparison.Ordinal);
        Assert.Empty(ItemText.FindMissingLines(markdown, text.Join(WorkItemType.Task, "KZ-E01-T01", "Title")));
    }

    [Fact]
    public void Epic_uses_its_own_section_names_and_keeps_a_result_section_in_the_description()
    {
        const string markdown =
            "# KZ-E01 — Title\n\n## Expected outcome\n\nGoal.\n\n## Closing criteria\n\n- [x] Works.\n\n## Result\n\nText.";
        var text = ItemText.Split(WorkItemType.Epic, markdown);

        Assert.Equal("Goal.", text.Objective);
        Assert.Null(text.Result);
        Assert.Equal("## Result\n\nText.", text.Description);
        Assert.Equal([new(ChecklistKind.Criterion, "Works.", true)], text.Checklist);
        Assert.Empty(ItemText.FindMissingLines(markdown, text.Join(WorkItemType.Epic, "KZ-E01", "Title")));
    }

    [Theory]
    [InlineData("a\nb", "a\nb", "")]
    [InlineData("a  \n\n\nb", "b\na", "")]
    [InlineData("a\na", "a", "a")]
    [InlineData("- [x] a", "- [ ] a", "- [x] a")]
    public void Missing_lines_are_found_even_when_repeated(string markdown, string joined, string expected) =>
        Assert.Equal(expected, string.Join('\n', ItemText.FindMissingLines(markdown, joined)));

    [Theory]
    [InlineData("", "Planned")]
    [InlineData("Planned,Planned", "Planned")]
    [InlineData("Planned,Ready", "Ready")]
    [InlineData("Ready,Blocked", "Blocked")]
    [InlineData("Blocked,InProgress", "InProgress")]
    [InlineData("Planned,Done", "InProgress")]
    [InlineData("Planned,Cancelled", "Planned")]
    [InlineData("Done,Cancelled", "Done")]
    [InlineData("Cancelled,Cancelled", "Cancelled")]
    public void Epic_status_comes_from_its_children(string children, string expected) =>
        Assert.Equal(
            Enum.Parse<WorkItemStatus>(expected),
            EpicStatus.Compute([.. children.Split(',', StringSplitOptions.RemoveEmptyEntries)
                .Select(Enum.Parse<WorkItemStatus>)]));

    [Fact]
    public void Position_follows_the_order_of_the_ids()
    {
        string[] ids = ["KZ-E01", "KZ-E01-T01", "KZ-E01-T99", "KZ-E02", "KZ-E10-T03"];

        Assert.Equal(ids, ids.Reverse().OrderBy(RoadmapId.GetPosition));
    }

    [Fact]
    public void A_file_that_cannot_be_imported_names_every_error()
    {
        var file = CreateFile(
            CreateTask("KZ-E01-T01"),
            CreateTask("KZ-E01-T01"),
            CreateTask("KZ-1"),
            CreateTask("KZ-E01-T02") with { Epic = "KZ-E09" },
            CreateTask("KZ-E01-T03") with { DependsOn = ["KZ-E01-T03", "KZ-E01-T08"] });
        var errors = RoadmapFileCheck.FindErrors(file with
        {
            Epics =
            [
                .. file.Epics,
                file.Epics[0] with { Id = "KZ-E02", Project = "other" },
                file.Epics[0] with { Id = "KZ-E03", Area = "Training", Phase = 2 },
                file.Epics[0] with { Id = "KZ-E04", Area = "Training" },
                file.Epics[0] with { Id = "KZ-E05", Phase = 1 },
            ],
        });

        Assert.Equal(
            [
                "KZ-E01-T01 appears 2 times.",
                "KZ-1 is not an ID of the roadmap.",
                "KZ-E02 belongs to an unknown project: other.",
                "KZ-E03 is in the phase 2, which its project does not have.",
                "KZ-E04 has an area and no phase.",
                "KZ-E01-T02 has no epic KZ-E09 in the project kaizen.",
                "KZ-E01-T03 depends on KZ-E01-T03, which is itself or does not exist.",
                "KZ-E01-T03 depends on KZ-E01-T08, which is itself or does not exist.",
            ],
            errors);
        Assert.Empty(RoadmapFileCheck.FindErrors(CreateFile(CreateTask("KZ-E01-T01"))));
        Assert.Single(RoadmapFileCheck.FindErrors(file with { SchemaVersion = 1 }));
    }

    [Fact]
    public void Data_that_breaks_no_rule_has_no_finding()
    {
        var file = CreateFile(
            CreateTask("KZ-E01-T01") with { Status = WorkItemStatus.Done, Priority = null, Markdown = "## Result\n\nOk." },
            CreateTask("KZ-E01-T02") with { Status = WorkItemStatus.InProgress, DependsOn = ["KZ-E01-T01"] });

        Assert.All(RoadmapRules.Check(file), finding => Assert.Empty(finding.Items));
    }

    [Fact]
    public void Each_broken_rule_is_listed()
    {
        var condition = new RoadmapCondition(
            "c",
            ConditionKind.External,
            ConditionStage.Start,
            ConditionState.Unknown,
            "Needs a server",
            "Buy it",
            null,
            [],
            null);
        var file = CreateFile(
            CreateTask("KZ-E01-T01") with { Status = WorkItemStatus.Ready, DependsOn = ["KZ-E01-T02"], Conditions = [condition] },
            CreateTask("KZ-E01-T02") with { Status = WorkItemStatus.Blocked, Priority = WorkItemPriority.P3 },
            CreateTask("KZ-E01-T03") with
            {
                Status = WorkItemStatus.Done,
                Markdown = "## Acceptance criteria\n\n- [ ] Open.\n\n## Result\n\nNot started.",
            },
            CreateTask("KZ-E01-T04") with { DependsOn = ["KZ-E01-T05"] },
            CreateTask("KZ-E01-T05") with { DependsOn = ["KZ-E01-T04"] });

        Assert.Equal(
            [
                "KZ-E01: PLANNED in the roadmap, IN_PROGRESS in the board",
                "KZ-E01-T01 (READY) waits for KZ-E01-T02 (BLOCKED)",
                "KZ-E01-T01 (READY): Needs a server (unknown)",
                "KZ-E01-T02",
                "KZ-E01-T03",
                "KZ-E01-T03: 1",
                "KZ-E01-T03 (DONE)",
                "KZ-E01-T01 (P2) depends on KZ-E01-T02 (P3)",
                "KZ-E01-T04, KZ-E01-T05",
            ],
            RoadmapRules.Check(file with { Epics = [file.Epics[0] with { Status = WorkItemStatus.Planned }] })
                .Select(finding => string.Join(", ", finding.Items)));
    }

    private static RoadmapFile CreateFile(params RoadmapTask[] tasks) => new(
        2,
        "abc",
        [new("kaizen", "KZ", "Kaizen", [new("Foundation", null)])],
        [new("KZ-E01", "kaizen", "Epic", WorkItemStatus.InProgress, "", null, null, "e.md", "# Epic", "# Epic")],
        tasks,
        []);

    private static RoadmapTask CreateTask(string id) => new(
        id,
        "KZ-E01",
        "kaizen",
        null,
        "Task",
        WorkItemStatus.Planned,
        WorkItemPriority.P2,
        [],
        [],
        null,
        null,
        "t.md",
        "# Task",
        "# Task");
}
