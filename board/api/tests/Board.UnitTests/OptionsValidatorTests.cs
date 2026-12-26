using Board.Api.Http;
using Board.Infrastructure.Persistence;

namespace Board.UnitTests;

public sealed class OptionsValidatorTests
{
    [Theory]
    [InlineData("")]
    [InlineData("Host=db;Password=top-secret")]
    [InlineData("top-secret")]
    public void Database_failure_names_the_variable_and_hides_the_value(string connectionString)
    {
        var result = new DatabaseOptionsValidator()
            .Validate(null, new DatabaseOptions { ConnectionString = connectionString });

        Assert.True(result.Failed);
        Assert.Contains("Database__ConnectionString", result.FailureMessage, StringComparison.Ordinal);
        Assert.DoesNotContain("top-secret", result.FailureMessage, StringComparison.Ordinal);
    }

    [Fact]
    public void Migration_failure_names_its_own_variable_and_hides_the_value()
    {
        var result = new DatabaseMigrationOptionsValidator()
            .Validate(null, new DatabaseMigrationOptions { MigrationConnectionString = "top-secret" });

        Assert.Contains("Database__MigrationConnectionString", result.FailureMessage, StringComparison.Ordinal);
        Assert.DoesNotContain("top-secret", result.FailureMessage, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("172.20.0.0/16", true)]
    [InlineData("fd00::/8", true)]
    [InlineData("172.20.0.0", false)]
    [InlineData("0.0.0.0/0", false)]
    [InlineData("proxy", false)]
    public void Trusted_network_must_be_a_limited_network(string network, bool valid)
    {
        var result = new ProxyOptionsValidator().Validate(null, new ProxyOptions { TrustedNetworks = [network] });

        Assert.Equal(valid, result.Succeeded);
    }

    [Theory]
    [InlineData("https://board.example.com", "Production", true)]
    [InlineData("http://localhost:5090", "Development", true)]
    [InlineData("http://board.example.com", "Production", false)]
    [InlineData("https://board.example.com/", "Production", false)]
    [InlineData("board.example.com", "Production", false)]
    [InlineData("", "Production", false)]
    public void Origin_has_no_path_and_uses_https_outside_development(string origin, string environment, bool valid)
    {
        var result = new AppOptionsValidator(new StubEnvironment(environment))
            .Validate(null, new AppOptions { Origin = origin });

        Assert.Equal(valid, result.Succeeded);
    }
}
