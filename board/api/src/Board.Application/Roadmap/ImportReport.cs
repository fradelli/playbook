using System.Text;

namespace Board.Application.Roadmap;

/// <summary>Writes the result of an import in Markdown, for the owner to read.</summary>
public static class ImportReport
{
    public static string Write(RoadmapFile file, ImportOutcome outcome, bool isTrial)
    {
        ArgumentNullException.ThrowIfNull(file);
        ArgumentNullException.ThrowIfNull(outcome);

        var text = new StringBuilder();
        text.Append("# Roadmap import\n\n");
        text.Append((outcome.IsSaved, isTrial) switch
        {
            (true, _) => "Saved.",
            (false, true) => "Trial: nothing was saved.",
            _ => "Nothing was saved, because the database would differ from the roadmap.",
        });
        text.Append($" Commit `{file.Commit}`.\n\n");
        text.Append("| | Roadmap | Database |\n| --- | --- | --- |\n");

        foreach (var count in outcome.Counts)
        {
            text.Append($"| {count.Name} | {count.InFile} | {count.InDatabase} |\n");
        }

        text.Append($"\n- New rows: {outcome.CreatedRows}\n");
        text.Append($"- New items: {outcome.Created.Count}\n");
        text.Append($"- Changed items: {outcome.Changed.Count}\n");
        text.Append($"- Archived items, no longer in the roadmap: {outcome.Archived.Count}\n");

        AppendList(text, "Differences", outcome.Differences);

        // In the first import every item is new, and a list of all of them says nothing.
        if (outcome.Created.Count < file.Epics.Count + file.Tasks.Count)
        {
            AppendList(text, "New items", outcome.Created);
        }

        AppendList(text, "Changed items", outcome.Changed);
        AppendList(text, "Archived items", outcome.Archived);
        text.Append("\n## Data that breaks a rule\n\nThe import keeps it as it is. The rule applies when the item changes.\n");

        foreach (var finding in RoadmapRules.Check(file))
        {
            text.Append($"\n### {finding.Rule}: {finding.Items.Count}\n");
            AppendItems(text, finding.Items);
        }

        AppendList(
            text,
            "Not imported: next actions without a task",
            [.. file.Notes.Select(note => $"{note.Project}: {note.NextAction}")]);

        return text.ToString();
    }

    private static void AppendList(StringBuilder text, string title, IReadOnlyList<string> items)
    {
        if (items.Count == 0 && title != "Differences")
        {
            return;
        }

        text.Append($"\n## {title}: {items.Count}\n");
        AppendItems(text, items);
    }

    private static void AppendItems(StringBuilder text, IReadOnlyList<string> items)
    {
        if (items.Count > 0)
        {
            text.Append('\n').AppendJoin('\n', items.Select(item => $"- {item}")).Append('\n');
        }
    }
}
