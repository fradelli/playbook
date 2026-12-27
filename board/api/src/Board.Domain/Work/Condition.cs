namespace Board.Domain.Work;

public enum ConditionKind
{
    Decision,
    Review,
    ManualValidation,
    External,
}

/// <summary>What the condition stops: the start or the end of the item.</summary>
public enum ConditionStage
{
    Start,
    Completion,
}

public enum ConditionState
{
    Pending,
    Resolved,

    /// <summary>Only in imported data: the roadmap named the condition and not its state.</summary>
    Unknown,
}

public sealed record ConditionContent(
    ConditionKind Kind,
    ConditionStage Stage,
    ConditionState State,
    string Reason,
    string Action,
    string? Responsible,
    DateTimeOffset? RecordedAt);

/// <summary>Something that is not an item and that an item waits for.</summary>
public sealed class Condition
{
    public Condition(
        Guid id,
        Guid workItemId,
        string? sourceKey,
        ConditionContent content,
        IReadOnlyList<string> evidence)
    {
        Id = id;
        WorkItemId = workItemId;
        SourceKey = sourceKey;
        Set(content, evidence);
    }

    // EF Core creates the rows that it reads with this one.
    private Condition()
    {
    }

    public Guid Id { get; private set; }

    public Guid WorkItemId { get; private set; }

    /// <summary>Identifies an imported condition in the next import.</summary>
    public string? SourceKey { get; private set; }

    public ConditionKind Kind { get; private set; }

    public ConditionStage Stage { get; private set; }

    public ConditionState State { get; private set; }

    public string Reason { get; private set; } = string.Empty;

    /// <summary>What someone must do.</summary>
    public string Action { get; private set; } = string.Empty;

    /// <summary>Who must do it.</summary>
    public string? Responsible { get; private set; }

    /// <summary>Links or paths that prove the resolution.</summary>
    public List<string> Evidence { get; private set; } = [];

    /// <summary>The date that the old roadmap kept for the last change of the condition.</summary>
    public DateTimeOffset? RecordedAt { get; private set; }

    public DateTimeOffset? ResolvedAt { get; private set; }

    /// <summary>Returns false when nothing changes.</summary>
    public bool Change(ConditionContent content, IReadOnlyList<string> evidence)
    {
        ArgumentNullException.ThrowIfNull(content);
        ArgumentNullException.ThrowIfNull(evidence);

        if (content == GetContent() && evidence.SequenceEqual(Evidence))
        {
            return false;
        }

        Set(content, evidence);

        return true;
    }

    public ConditionContent GetContent() => new(Kind, Stage, State, Reason, Action, Responsible, RecordedAt);

    private void Set(ConditionContent content, IReadOnlyList<string> evidence)
    {
        Kind = content.Kind;
        Stage = content.Stage;
        State = content.State;
        Reason = content.Reason;
        Action = content.Action;
        Responsible = content.Responsible;
        RecordedAt = content.RecordedAt;
        Evidence = [.. evidence];
    }
}
