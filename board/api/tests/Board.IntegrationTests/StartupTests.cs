using Board.Infrastructure.Persistence;
using Microsoft.Extensions.Options;

namespace Board.IntegrationTests;

public sealed class StartupTests
{
    [Theory]
    [InlineData("Database:ConnectionString", null, "Database__ConnectionString")]
    [InlineData("Database:ConnectionString", "top-secret", "Database__ConnectionString")]
    [InlineData("Access:RateLimitSecret", null, "Access__RateLimitSecret")]
    [InlineData("Access:RateLimitSecret", "top-secret", "Access__RateLimitSecret")]
    [InlineData("Access:Limits:SignInPerAddress:Permits", "0", "Access__Limits__SignInPerAddress")]
    [InlineData("App:Origin", null, "App__Origin")]
    [InlineData("App:Origin", "http://top-secret", "App__Origin")]
    [InlineData("Proxy:TrustedNetworks:0", "top-secret", "Proxy__TrustedNetworks__0")]
    public void Wrong_setting_stops_the_startup_and_is_named(string key, string? value, string variable)
    {
        using var factory = new ApiFactory();
        factory.Settings.Remove(key);

        if (value is not null)
        {
            factory.Settings[key] = value;
        }

        var exception = Assert.Throws<OptionsValidationException>(factory.CreateClient);

        Assert.Contains(variable, exception.Message, StringComparison.Ordinal);
        Assert.DoesNotContain("top-secret", exception.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task Only_the_migrate_command_needs_the_migration_role()
    {
        using var factory = new ApiFactory();
        using var client = factory.CreateClient();

        var exception = await Assert.ThrowsAsync<OptionsValidationException>(
            () => DatabaseMigrator.MigrateAsync(factory.Services, TestContext.Current.CancellationToken));

        Assert.Contains("Database__MigrationConnectionString", exception.Message, StringComparison.Ordinal);
    }
}
