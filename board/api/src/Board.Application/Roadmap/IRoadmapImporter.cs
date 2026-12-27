namespace Board.Application.Roadmap;

public interface IRoadmapImporter
{
    /// <summary>
    /// Copies the file to the database in one transaction, reads it back, and compares. It saves only when
    /// nothing differs and <paramref name="isTrial"/> is false. The file must have no error of
    /// <see cref="RoadmapFileCheck"/>.
    /// </summary>
    Task<ImportOutcome> ImportAsync(RoadmapFile file, bool isTrial, CancellationToken cancellationToken);
}

/// <param name="IsSaved">False in a trial, or when something differs.</param>
/// <param name="CreatedRows">New rows, in every table.</param>
/// <param name="Created">Keys of the new items.</param>
/// <param name="Changed">Keys of the items that differ from the last import.</param>
/// <param name="Archived">Keys of the imported items that the file no longer has.</param>
/// <param name="Counts">How many of each thing the file and the database have.</param>
/// <param name="Differences">What the database has different from the file.</param>
public sealed record ImportOutcome(
    bool IsSaved,
    int CreatedRows,
    IReadOnlyList<string> Created,
    IReadOnlyList<string> Changed,
    IReadOnlyList<string> Archived,
    IReadOnlyList<ImportCount> Counts,
    IReadOnlyList<string> Differences);

public sealed record ImportCount(string Name, int InFile, int InDatabase);
