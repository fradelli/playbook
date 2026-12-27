namespace Board.Application.Access;

/// <summary>An operation with its own counter. The configuration gives the size and the window of each one.</summary>
public enum RateLimit
{
    SignInPerAddress,
    SignInPerUsername,
    UseLinkPerAddress,
}

public interface IRateLimiter
{
    /// <summary>Counts one use. Returns how long to wait when the limit is over.</summary>
    /// <param name="limit">The operation.</param>
    /// <param name="subject">The address or the username that is counted. It is stored only as a keyed hash.</param>
    /// <param name="cancellationToken">Cancels the operation.</param>
    Task<TimeSpan?> CountAsync(RateLimit limit, string subject, CancellationToken cancellationToken);

    /// <summary>Takes back one use, because only the failed ones count.</summary>
    Task ReleaseAsync(RateLimit limit, string subject, CancellationToken cancellationToken);
}
