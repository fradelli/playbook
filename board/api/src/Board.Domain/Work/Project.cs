namespace Board.Domain.Work;

public sealed class Project(Guid id, string slug, string prefix, string name)
{
    public Guid Id { get; private set; } = id;

    /// <summary>The name of the project folder, such as <c>design-system</c>.</summary>
    public string Slug { get; private set; } = slug;

    /// <summary>What the item keys start with, such as <c>KZ</c>.</summary>
    public string Prefix { get; private set; } = prefix;

    public string Name { get; private set; } = name;

    /// <summary>The number of the next item that is created in the board, such as 1 for <c>KZ-1</c>.</summary>
    public int NextNumber { get; private set; } = 1;

    public DateTimeOffset? ArchivedAt { get; private set; }

    public void Rename(string name) => Name = name;
}

/// <summary>A code repository where a project delivers its tasks.</summary>
public sealed class Repository(Guid id, Guid projectId, string fullName)
{
    public Guid Id { get; private set; } = id;

    public Guid ProjectId { get; private set; } = projectId;

    /// <summary>Such as <c>fradelli/playbook</c>.</summary>
    public string FullName { get; private set; } = fullName;
}
