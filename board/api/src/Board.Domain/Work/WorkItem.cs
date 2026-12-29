namespace Board.Domain.Work;

/// <summary>What can change in an item, without its checklist, links, and conditions.</summary>
public sealed record WorkItemContent
{
    public required string Title { get; init; }

    public Guid? ParentId { get; init; }

    public Guid? RepositoryId { get; init; }

    /// <summary>The part of the product that an epic belongs to. Without one, the Map shows it as a prerequisite.</summary>
    public string? Area { get; init; }

    /// <summary>Only an epic has one, and an epic with an area always does.</summary>
    public Guid? PhaseId { get; init; }

    /// <summary>Null only in an epic: see <see cref="EpicStatus"/>.</summary>
    public WorkItemStatus? Status { get; init; }

    public WorkItemPriority? Priority { get; init; }

    /// <summary>The order among the items of the same priority.</summary>
    public int Position { get; init; }

    public string? Objective { get; init; }

    /// <summary>Markdown with the sections that have no field of their own.</summary>
    public string? Description { get; init; }

    public string? Result { get; init; }

    public string? Branch { get; init; }

    public string? NextAction { get; init; }
}

/// <summary>An epic, a story, or a task.</summary>
public sealed class WorkItem
{
    private const string EmptyResult = "Not started.";

    public WorkItem(Guid id, string key, Guid projectId, WorkItemType type, WorkItemContent content, DateTimeOffset now)
    {
        Id = id;
        Key = key;
        ProjectId = projectId;
        Type = type;
        Set(content);
        UpdatedAt = now;
    }

    // EF Core creates the rows that it reads with this one.
    private WorkItem()
    {
        Key = string.Empty;
        Title = string.Empty;
    }

    public Guid Id { get; private set; }

    /// <summary>Such as <c>KZ-1</c>, or <c>KZ-E06-T36</c> for an item of the old roadmap. Never changes.</summary>
    public string Key { get; private set; }

    public Guid ProjectId { get; private set; }

    public WorkItemType Type { get; private set; }

    public Guid? ParentId { get; private set; }

    public Guid? RepositoryId { get; private set; }

    public string? Area { get; private set; }

    public Guid? PhaseId { get; private set; }

    public string Title { get; private set; } = string.Empty;

    public WorkItemStatus? Status { get; private set; }

    public WorkItemPriority? Priority { get; private set; }

    public int Position { get; private set; }

    public Guid? AssigneeId { get; private set; }

    public string? Objective { get; private set; }

    public string? Description { get; private set; }

    public string? Result { get; private set; }

    /// <summary>False when nobody wrote a result, or when the text is still the one of the task template.</summary>
    public bool HasResult => !string.IsNullOrWhiteSpace(Result) && Result.Trim() != EmptyResult;

    public string? Branch { get; private set; }

    public string? NextAction { get; private set; }

    /// <summary>Grows with every change, so a write based on an old copy can be refused.</summary>
    public int Version { get; private set; } = 1;

    /// <summary>Null when the date is unknown, as in every imported item.</summary>
    public DateTimeOffset? CreatedAt { get; private set; }

    public DateTimeOffset UpdatedAt { get; private set; }

    public DateTimeOffset? StartedAt { get; private set; }

    public DateTimeOffset? FinishedAt { get; private set; }

    public DateTimeOffset? ArchivedAt { get; private set; }

    /// <summary>Returns false, and changes nothing, when the content is the same.</summary>
    public bool Change(WorkItemContent content)
    {
        ArgumentNullException.ThrowIfNull(content);

        if (content == GetContent())
        {
            return false;
        }

        Set(content);

        return true;
    }

    /// <summary>Records a change of the item or of its checklist, links, or conditions.</summary>
    public void MarkChanged(DateTimeOffset now)
    {
        Version++;
        UpdatedAt = now;
    }

    /// <summary>A finished item has no priority and an end date. An open one has a priority and no end date.</summary>
    public void Move(WorkItemStatus status, WorkItemPriority? priority, DateTimeOffset now)
    {
        Status = status;
        Priority = status.IsFinal() ? null : priority;
        FinishedAt = status.IsFinal() ? now : null;

        if (status == WorkItemStatus.InProgress)
        {
            StartedAt ??= now;
        }
    }

    public void RecordResult(string result) => Result = result;

    public void Prioritize(WorkItemPriority priority) => Priority = priority;

    public void PlaceAt(int position) => Position = position;

    /// <summary>Records who works on the item, where, and what comes next.</summary>
    public void Assign(Guid? assigneeId, string? branch, string? nextAction)
    {
        AssigneeId = assigneeId;
        Branch = branch;
        NextAction = nextAction;
    }

    /// <summary>Takes an epic out of a phase that will no longer exist.</summary>
    public void LeavePhase()
    {
        Area = null;
        PhaseId = null;
    }

    public void Archive(DateTimeOffset now) => ArchivedAt = now;

    public void Restore() => ArchivedAt = null;

    public WorkItemContent GetContent() => new()
    {
        Title = Title,
        ParentId = ParentId,
        RepositoryId = RepositoryId,
        Area = Area,
        PhaseId = PhaseId,
        Status = Status,
        Priority = Priority,
        Position = Position,
        Objective = Objective,
        Description = Description,
        Result = Result,
        Branch = Branch,
        NextAction = NextAction,
    };

    private void Set(WorkItemContent content)
    {
        Title = content.Title;
        ParentId = content.ParentId;
        RepositoryId = content.RepositoryId;
        Area = content.Area;
        PhaseId = content.PhaseId;
        Status = content.Status;
        Priority = content.Priority;
        Position = content.Position;
        Objective = content.Objective;
        Description = content.Description;
        Result = content.Result;
        Branch = content.Branch;
        NextAction = content.NextAction;
    }
}
