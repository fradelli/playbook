namespace Board.Domain.Work;

/// <summary><see cref="FromId"/> depends on, or relates to, <see cref="ToId"/>.</summary>
public sealed class ItemLink(Guid id, Guid fromId, Guid toId, LinkKind kind)
{
    public Guid Id { get; private set; } = id;

    public Guid FromId { get; private set; } = fromId;

    public Guid ToId { get; private set; } = toId;

    public LinkKind Kind { get; private set; } = kind;
}
