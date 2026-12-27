using Board.Application.Access;

namespace Board.Infrastructure.Access;

public sealed class AccessOptions
{
    public const string SectionName = "Access";

    /// <summary>Hides the addresses and the usernames in the limit counters. A change restarts the counters.</summary>
    public string RateLimitSecret { get; init; } = string.Empty;

    public AccessLimits Limits { get; init; } = new();
}

public sealed class AccessLimits
{
    private static readonly TimeSpan _defaultWindow = TimeSpan.FromMinutes(15);

    public RateLimitRule SignInPerAddress { get; init; } = new() { Permits = 20, Window = _defaultWindow };

    public RateLimitRule SignInPerUsername { get; init; } = new() { Permits = 10, Window = _defaultWindow };

    public RateLimitRule UseLinkPerAddress { get; init; } = new() { Permits = 10, Window = _defaultWindow };

    public RateLimitRule Get(RateLimit limit) => limit switch
    {
        RateLimit.SignInPerAddress => SignInPerAddress,
        RateLimit.SignInPerUsername => SignInPerUsername,
        RateLimit.UseLinkPerAddress => UseLinkPerAddress,
        _ => throw new ArgumentOutOfRangeException(nameof(limit), limit, "Unknown limit."),
    };
}

public sealed class RateLimitRule
{
    public int Permits { get; init; }

    public TimeSpan Window { get; init; }
}
