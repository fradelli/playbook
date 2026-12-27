using System.Collections.Concurrent;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace Board.IntegrationTests;

/// <summary>Runs the API in memory. Port 1 refuses connections, so the database is down by default.</summary>
public sealed class ApiFactory : WebApplicationFactory<Program>
{
    public const string AppOrigin = "https://board.example.com";
    public const string UnreachableDatabase = "Host=127.0.0.1;Port=1;Database=board;Username=board;Password=top-secret";

    public Dictionary<string, string> Settings { get; } = new()
    {
        ["Access:RateLimitSecret"] = "integration-tests-only-not-a-real-secret",
        ["App:Origin"] = AppOrigin,
        ["Database:ConnectionString"] = UnreachableDatabase,
    };

    public TestClock Clock { get; } = new();

    public ConcurrentQueue<string> Logs { get; } = new();

    /// <summary>The address that the API sees as its caller. The test server has none.</summary>
    public System.Net.IPAddress? CallerAddress { get; init; }

    protected override void ConfigureClient(HttpClient client)
    {
        base.ConfigureClient(client);
        client.DefaultRequestHeaders.Add("Origin", AppOrigin);
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Staging");

        foreach (var (key, value) in Settings)
        {
            builder.UseSetting(key, value);
        }

        builder.ConfigureTestServices(services =>
        {
            services.AddControllers().AddApplicationPart(typeof(ProbeController).Assembly);
            services.AddSingleton<TimeProvider>(Clock);
            services.AddSingleton<IStartupFilter>(new CallerAddressFilter(CallerAddress));
            services.AddSingleton<ILoggerProvider>(new LogCollector(Logs));
        });
    }
}
