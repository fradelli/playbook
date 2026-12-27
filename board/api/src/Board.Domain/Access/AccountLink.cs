namespace Board.Domain.Access;

/// <summary>A link that works once. The database keeps only the hash of its token.</summary>
public sealed class AccountLink(
    Guid id,
    Guid accountId,
    LinkPurpose purpose,
    string tokenHash,
    DateTimeOffset createdAt)
{
    public static readonly TimeSpan Lifetime = TimeSpan.FromHours(24);

    public Guid Id { get; private set; } = id;

    public Guid AccountId { get; private set; } = accountId;

    public LinkPurpose Purpose { get; private set; } = purpose;

    public string TokenHash { get; private set; } = tokenHash;

    public DateTimeOffset CreatedAt { get; private set; } = createdAt;

    public DateTimeOffset ExpiresAt { get; private set; } = createdAt + Lifetime;

    public DateTimeOffset? UsedAt { get; private set; }

    public bool IsExpired(DateTimeOffset now) => now >= ExpiresAt;

    public void Use(DateTimeOffset now) => UsedAt = now;
}
