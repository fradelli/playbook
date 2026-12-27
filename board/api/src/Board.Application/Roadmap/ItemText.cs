using System.Text.RegularExpressions;
using Board.Domain.Work;

namespace Board.Application.Roadmap;

public sealed record ChecklistEntry(ChecklistKind Kind, string Text, bool IsChecked);

/// <summary>
/// The text of an item in parts. <see cref="Split"/> divides a Markdown file, and <see cref="Join"/> puts the
/// parts together again, so the import can prove that no line was lost.
/// </summary>
public sealed partial record ItemText(
    string? Objective,
    string? Description,
    string? Result,
    IReadOnlyList<ChecklistEntry> Checklist)
{
    private const string Subtasks = "Subtasks";
    private const string TaskResult = "Result";

    /// <param name="type">Decides the names of the sections.</param>
    /// <param name="markdown">The file without its frontmatter.</param>
    public static ItemText Split(WorkItemType type, string markdown)
    {
        ArgumentNullException.ThrowIfNull(markdown);

        string? objective = null;
        string? result = null;
        var checklist = new List<ChecklistEntry>();
        var description = new List<string>();
        var known = new HashSet<string>();

        foreach (var (heading, text) in ReadSections(markdown))
        {
            // Only the first section with a name fills its field. Another one stays in the description.
            var isFirst = heading is not null && known.Add(heading);

            if (isFirst && heading == GetObjectiveName(type))
            {
                objective = text;
            }
            else if (isFirst && type != WorkItemType.Epic && heading == TaskResult)
            {
                result = text;
            }
            else if (isFirst && GetChecklistKind(type, heading) is { } kind)
            {
                var (entries, rest) = ReadChecklist(kind, text);
                checklist.AddRange(entries);

                // Text among the items, or a section without items, has no field of its own.
                if (rest.Length > 0 || entries.Count == 0)
                {
                    description.Add(Write(heading, rest));
                }
            }
            else
            {
                description.Add(Write(heading, text));
            }
        }

        return new ItemText(
            objective,
            description.Count == 0 ? null : string.Join("\n\n", description),
            result,
            checklist);
    }

    public string Join(WorkItemType type, string key, string title)
    {
        var sections = new List<string> { type == WorkItemType.Epic ? $"# {key} — {title}" : $"# {title}" };

        if (Objective is not null)
        {
            sections.Add(Write(GetObjectiveName(type), Objective));
        }

        if (Description is not null)
        {
            sections.Add(Description);
        }

        foreach (var kind in Enum.GetValues<ChecklistKind>())
        {
            var lines = Checklist
                .Where(entry => entry.Kind == kind)
                .Select(entry => $"- [{(entry.IsChecked ? 'x' : ' ')}] {entry.Text}")
                .ToList();

            if (lines.Count > 0)
            {
                sections.Add(Write(GetChecklistName(type, kind), string.Join('\n', lines)));
            }
        }

        if (Result is not null && type != WorkItemType.Epic)
        {
            sections.Add(Write(TaskResult, Result));
        }

        return string.Join("\n\n", sections);
    }

    /// <summary>
    /// Returns the lines of <paramref name="markdown"/> that <paramref name="joined"/> does not have. Blank
    /// lines and spaces at the end of a line are not text.
    /// </summary>
    public static IReadOnlyList<string> FindMissingLines(string markdown, string joined)
    {
        var available = ReadLines(joined).CountBy(line => line).ToDictionary();

        return [.. ReadLines(markdown).Where(line =>
        {
            var count = available.GetValueOrDefault(line);
            available[line] = count - 1;

            return count <= 0;
        })];
    }

    private static IEnumerable<string> ReadLines(string text) =>
        text.Split('\n').Select(line => line.TrimEnd()).Where(line => line.Length > 0);

    private static string GetObjectiveName(WorkItemType type) =>
        type == WorkItemType.Epic ? "Expected outcome" : "Objective";

    private static string GetChecklistName(WorkItemType type, ChecklistKind kind) => (type, kind) switch
    {
        (_, ChecklistKind.Subtask) => Subtasks,
        (WorkItemType.Epic, _) => "Closing criteria",
        _ => "Acceptance criteria",
    };

    private static ChecklistKind? GetChecklistKind(WorkItemType type, string? heading) =>
        Enum.GetValues<ChecklistKind>()
            .Where(kind => GetChecklistName(type, kind) == heading)
            .Select(kind => (ChecklistKind?)kind)
            .SingleOrDefault();

    private static string Write(string? heading, string text) => (heading, text) switch
    {
        (null, _) => text,
        (_, "") => $"## {heading}",
        _ => $"## {heading}\n\n{text}",
    };

    /// <summary>Returns the text before the first section, if any, with a null heading. The title stays out.</summary>
    private static List<(string? Heading, string Text)> ReadSections(string markdown)
    {
        var sections = new List<(string? Heading, List<string> Lines)> { (null, []) };
        var hasTitle = false;
        var isCode = false;

        foreach (var line in markdown.Split('\n'))
        {
            isCode ^= line.StartsWith("```", StringComparison.Ordinal);

            if (!isCode && !hasTitle && line.StartsWith("# ", StringComparison.Ordinal))
            {
                hasTitle = true;
            }
            else if (!isCode && line.StartsWith("## ", StringComparison.Ordinal))
            {
                sections.Add((line[3..].Trim(), []));
            }
            else
            {
                sections[^1].Lines.Add(line);
            }
        }

        return [.. sections
            .Select(section => (section.Heading, Text: string.Join('\n', section.Lines).Trim('\n', ' ')))
            .Where(section => section.Heading is not null || section.Text.Length > 0)];
    }

    private static (List<ChecklistEntry> Entries, string OtherText) ReadChecklist(ChecklistKind kind, string text)
    {
        var entries = new List<ChecklistEntry>();
        var rest = new List<string>();
        var isInEntry = false;

        foreach (var line in text.Split('\n'))
        {
            if (Checkbox().Match(line) is { Success: true } match)
            {
                entries.Add(new ChecklistEntry(kind, match.Groups["text"].Value, match.Groups["mark"].Value != " "));
                isInEntry = true;
            }
            else if (isInEntry && line.StartsWith(' ') && !string.IsNullOrWhiteSpace(line))
            {
                entries[^1] = entries[^1] with { Text = $"{entries[^1].Text}\n{line}" };
            }
            else
            {
                rest.Add(line);
                isInEntry = false;
            }
        }

        return (entries, string.Join('\n', rest).Trim('\n', ' '));
    }

    [GeneratedRegex(@"^- \[(?<mark>[ xX])\] (?<text>.*)$", RegexOptions.CultureInvariant)]
    private static partial Regex Checkbox();
}
