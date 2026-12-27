using System.Security.Cryptography;
using System.Text;
using Board.Application.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Board.Infrastructure.Access;

/// <summary>Counts in PostgreSQL, so a restart keeps the limits.</summary>
internal sealed class RateLimiter(BoardDbContext context, IOptions<AccessOptions> options, TimeProvider clock)
    : IRateLimiter
{
    public async Task<TimeSpan?> CountAsync(RateLimit limit, string subject, CancellationToken cancellationToken)
    {
        var rule = options.Value.Limits.Get(limit);
        var keyHash = Hash(limit, subject);
        var now = clock.GetUtcNow();
        var lastEndedStart = now - rule.Window;

        // One statement, so requests at the same time never count the same number.
        var counters = await context.Database.SqlQuery<Counter>(
            $"""
            INSERT INTO board.rate_limit AS current (key_hash, window_start, count)
            VALUES ({keyHash}, {now}, 1)
            ON CONFLICT (key_hash) DO UPDATE SET
                count = CASE WHEN current.window_start <= {lastEndedStart} THEN 1 ELSE current.count + 1 END,
                window_start =
                    CASE WHEN current.window_start <= {lastEndedStart} THEN {now} ELSE current.window_start END
            RETURNING count, window_start
            """).ToListAsync(cancellationToken);
        var counter = counters.Single();

        return counter.Count > rule.Permits ? counter.WindowStart + rule.Window - now : null;
    }

    public Task ReleaseAsync(RateLimit limit, string subject, CancellationToken cancellationToken)
    {
        var keyHash = Hash(limit, subject);

        return context.Database.ExecuteSqlAsync(
            $"UPDATE board.rate_limit SET count = count - 1 WHERE key_hash = {keyHash} AND count > 0",
            cancellationToken);
    }

    private string Hash(RateLimit limit, string subject) => Convert.ToHexStringLower(HMACSHA256.HashData(
        Encoding.UTF8.GetBytes(options.Value.RateLimitSecret),
        Encoding.UTF8.GetBytes($"{limit}:{subject}")));

    private sealed record Counter(int Count, DateTimeOffset WindowStart);
}
