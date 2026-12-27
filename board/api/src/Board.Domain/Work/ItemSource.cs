namespace Board.Domain.Work;

/// <summary>The Markdown file that an item came from, exactly as it was.</summary>
public sealed class ItemSource(Guid workItemId, string path, string commit, string markdown)
{
    public Guid WorkItemId { get; private set; } = workItemId;

    public string Path { get; private set; } = path;

    /// <summary>The first commit imported with this text.</summary>
    public string Commit { get; private set; } = commit;

    public string Markdown { get; private set; } = markdown;

    public void Change(string path, string commit, string markdown)
    {
        if (path == Path && markdown == Markdown)
        {
            return;
        }

        Path = path;
        Commit = commit;
        Markdown = markdown;
    }
}
