namespace Board.Domain.Access;

/// <summary>A sign-in on one browser. It ends after 30 days without use, or 90 days after the sign-in.</summary>
public sealed class Session(Guid id, Guid accountId, string tokenHash, DateTimeOffset createdAt)
{
    public static readonly TimeSpan IdleLifetime = TimeSpan.FromDays(30);
    public static readonly TimeSpan TotalLifetime = TimeSpan.FromDays(90);

    /// <summary>The idle limit moves at most once in this interval, so a check rarely writes.</summary>
    public static readonly TimeSpan ExtensionInterval = TimeSpan.FromHours(24);

    public Guid Id { get; private set; } = id;

    public Guid AccountId { get; private set; } = accountId;

    public string TokenHash { get; private set; } = tokenHash;

    public DateTimeOffset CreatedAt { get; private set; } = createdAt;

    public DateTimeOffset ExpiresAt { get; private set; } = createdAt + TotalLifetime;

    public DateTimeOffset IdleExpiresAt { get; private set; } = createdAt + IdleLifetime;

    public DateTimeOffset? RevokedAt { get; private set; }

    public bool IsActive(DateTimeOffset now) => RevokedAt is null && now < ExpiresAt && now < IdleExpiresAt;

    public bool NeedsExtension(DateTimeOffset now) => now + IdleLifetime - IdleExpiresAt >= ExtensionInterval;

    public void Extend(DateTimeOffset now) => IdleExpiresAt = now + IdleLifetime;
}
