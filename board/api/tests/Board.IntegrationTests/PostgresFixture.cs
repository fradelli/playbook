using Board.Infrastructure.Persistence;
using DotNet.Testcontainers.Builders;
using Npgsql;
using Testcontainers.PostgreSql;

[assembly: AssemblyFixture(typeof(Board.IntegrationTests.PostgresFixture))]

namespace Board.IntegrationTests;

/// <summary>
/// One disposable PostgreSQL for all the tests, prepared with the real setup file.
/// Each test copies its own database from a template.
/// </summary>
public sealed class PostgresFixture : IAsyncLifetime
{
    public const string Image = "postgres:18.6-alpine";
    private const string Template = "board_template";

    private readonly PostgreSqlContainer _server = new PostgreSqlBuilder(Image)
        .WithEnvironment("BOARD_MIGRATION_PASSWORD", "migration-test")
        .WithEnvironment("BOARD_RUNTIME_PASSWORD", "runtime-test")
        .WithResourceMapping(
            FilePath.Of(Path.Combine(AppContext.BaseDirectory, "setup-roles.sql")),
            FilePath.Of("/setup/setup-roles.sql"))
        .Build();

    public async ValueTask InitializeAsync()
    {
        await _server.StartAsync(TestContext.Current.CancellationToken);
        await ExecuteAsync("postgres", $"CREATE DATABASE {Template}");
        await RunSetupAsync(Template);
    }

    public async ValueTask DisposeAsync() => await _server.DisposeAsync();

    /// <summary>Runs the file that an administrator runs in each database.</summary>
    public async Task RunSetupAsync(string database)
    {
        var result = await _server.ExecAsync(
            ["psql", "-U", PostgreSqlBuilder.DefaultUsername, "-d", database, "-f", "/setup/setup-roles.sql"],
            TestContext.Current.CancellationToken);

        Assert.True(result.ExitCode == 0, result.Stderr);
    }

    /// <summary>Returns the API on a database that has the roles and no migration.</summary>
    public async Task<ApiFactory> CreateApiOnEmptyDatabaseAsync()
    {
        var name = $"test_{Guid.NewGuid():N}";
        await ExecuteAsync("postgres", $"CREATE DATABASE {name} TEMPLATE {Template}");

        var factory = new ApiFactory();
        factory.Settings["Database:ConnectionString"] = ConnectAs("board_runtime", "runtime-test", name);
        factory.Settings["Database:MigrationConnectionString"] =
            ConnectAs("board_migration", "migration-test", name);

        return factory;
    }

    /// <summary>Returns the API on a database that has every migration.</summary>
    /// <param name="settings">What differs from the usual configuration. It has no effect after this call.</param>
    public async Task<ApiFactory> CreateApiAsync(params (string Key, string Value)[] settings)
    {
        var factory = await CreateApiOnEmptyDatabaseAsync();

        foreach (var (key, value) in settings)
        {
            factory.Settings[key] = value;
        }

        await DatabaseMigrator.MigrateAsync(factory.Services, TestContext.Current.CancellationToken);

        return factory;
    }

    private string ConnectAs(string username, string password, string database) =>
        new NpgsqlConnectionStringBuilder(_server.GetConnectionString())
        {
            Database = database,
            Username = username,
            Password = password,
        }.ConnectionString;

    private async Task ExecuteAsync(string database, string sql)
    {
        // No pool, because an open connection to the template would block its copy.
        var connection = new NpgsqlConnectionStringBuilder(_server.GetConnectionString())
        {
            Database = database,
            Pooling = false,
        };
        await using var server = NpgsqlDataSource.Create(connection);
        await using var command = server.CreateCommand(sql);
        await command.ExecuteNonQueryAsync(TestContext.Current.CancellationToken);
    }
}
