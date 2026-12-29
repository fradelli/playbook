namespace Board.Domain.Work;

/// <summary>A stage of a project, and a column of its Map.</summary>
public sealed class Phase(Guid id, Guid projectId, int position, string name, string? milestone)
{
    public Guid Id { get; private set; } = id;

    public Guid ProjectId { get; private set; } = projectId;

    /// <summary>The order among the phases of the project. The first one is 1.</summary>
    public int Position { get; private set; } = position;

    public string Name { get; private set; } = name;

    /// <summary>What is true when the phase ends.</summary>
    public string? Milestone { get; private set; } = milestone;

    public void Change(string name, string? milestone)
    {
        Name = name;
        Milestone = milestone;
    }
}
