using System.Globalization;
using System.Text.RegularExpressions;

namespace Board.Application.Roadmap;

/// <summary>An ID of the old roadmap, such as <c>KZ-E06</c> or <c>KZ-E06-T36</c>.</summary>
public static partial class RoadmapId
{
    private const int TasksInEpic = 100;

    public static bool IsValid(string id) => Format().IsMatch(id);

    /// <summary>
    /// Keeps the old order of a list, which is the order of the IDs. It comes from the numbers of the ID, so a
    /// new item never moves another one.
    /// </summary>
    public static int GetPosition(string id)
    {
        var match = Format().Match(id);
        var task = match.Groups["task"];

        return (Parse(match.Groups["epic"]) * TasksInEpic) + (task.Success ? Parse(task) : 0);
    }

    private static int Parse(Group group) => int.Parse(group.ValueSpan, CultureInfo.InvariantCulture);

    [GeneratedRegex(@"\A[A-Z]{2}-E(?<epic>[0-9]{2})(-T(?<task>[0-9]{2}))?\z", RegexOptions.CultureInvariant)]
    private static partial Regex Format();
}
