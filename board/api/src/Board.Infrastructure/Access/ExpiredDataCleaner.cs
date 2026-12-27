using Board.Application.Access;
using Board.Domain.Access;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Board.Infrastructure.Access;

/// <summary>
/// Deletes, every hour, the counters of past windows, the sessions past their total limit, and the links that
/// expired more than a day ago.
/// </summary>
internal sealed partial class ExpiredDataCleaner(
    IServiceScopeFactory scopes,
    IOptions<AccessOptions> options,
    TimeProvider clock,
    ILogger<ExpiredDataCleaner> logger) : BackgroundService
{
    /// <summary>For this time after the end, a link still answers why it does not work.</summary>
    public static readonly TimeSpan LinkRetention = TimeSpan.FromDays(1);

    private static readonly TimeSpan _interval = TimeSpan.FromHours(1);

    public async Task CleanAsync(CancellationToken cancellationToken)
    {
        await using var scope = scopes.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<BoardDbContext>();
        var now = clock.GetUtcNow();
        var lastLinkEnd = now - LinkRetention;
        var lastWindowStart = now - Enum.GetValues<RateLimit>().Max(limit => options.Value.Limits.Get(limit).Window);

        await context.Set<RateLimitCounter>()
            .Where(counter => counter.WindowStart <= lastWindowStart)
            .ExecuteDeleteAsync(cancellationToken);
        await context.Set<AccountLink>()
            .Where(link => link.ExpiresAt <= lastLinkEnd)
            .ExecuteDeleteAsync(cancellationToken);
        await context.Set<Session>()
            .Where(session => session.ExpiresAt <= now)
            .ExecuteDeleteAsync(cancellationToken);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(_interval);

        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            try
            {
                await CleanAsync(stoppingToken);
            }
            catch (Exception exception) when (!stoppingToken.IsCancellationRequested)
            {
                LogFailure(exception.GetType().FullName);
            }
        }
    }

    [LoggerMessage(
        EventName = "cleaning_failed",
        Level = LogLevel.Error,
        Message = "Expired data was not deleted: {ExceptionType}")]
    private partial void LogFailure(string? exceptionType);
}
