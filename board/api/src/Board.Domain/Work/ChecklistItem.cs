namespace Board.Domain.Work;

/// <summary>A subtask or an acceptance criterion of an item.</summary>
public sealed class ChecklistItem(
    Guid id,
    Guid workItemId,
    ChecklistKind kind,
    int position,
    string text,
    bool isChecked)
{
    public Guid Id { get; private set; } = id;

    public Guid WorkItemId { get; private set; } = workItemId;

    public ChecklistKind Kind { get; private set; } = kind;

    public int Position { get; private set; } = position;

    /// <summary>Markdown.</summary>
    public string Text { get; private set; } = text;

    public bool IsChecked { get; private set; } = isChecked;

    /// <summary>Returns false when nothing changes.</summary>
    public bool Change(string text, bool isChecked)
    {
        if (text == Text && isChecked == IsChecked)
        {
            return false;
        }

        Text = text;
        IsChecked = isChecked;

        return true;
    }
}
