namespace Board.Infrastructure.Access;

/// <summary>How many times one address or username used an operation in the current window.</summary>
internal sealed class RateLimitCounter
{
    /// <summary>A keyed hash of the operation and the subject, because an address is personal data.</summary>
    public required string KeyHash { get; init; }

    public DateTimeOffset WindowStart { get; init; }

    public int Count { get; init; }
}
