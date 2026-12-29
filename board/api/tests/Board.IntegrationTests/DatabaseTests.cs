using System.Net;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Npgsql;

namespace Board.IntegrationTests;

public sealed class DatabaseTests(PostgresFixture postgres)
{
    private const string ListTables =
        """
        SELECT coalesce(string_agg(schemaname || '.' || tablename, ',' ORDER BY schemaname, tablename), '')
        FROM pg_tables WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
        """;

    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    [Fact]
    public async Task Starting_the_api_applies_no_migration()
    {
        await using var factory = await postgres.CreateApiOnEmptyDatabaseAsync();
        using var client = factory.CreateClient();
        using var ready = await client.GetAsync("/health/ready", Cancellation);

        Assert.Equal(HttpStatusCode.OK, ready.StatusCode);
        Assert.Equal(string.Empty, await RunAsync(factory, "ConnectionString", ListTables));
    }

    [Fact]
    public async Task Migrations_build_the_current_model_only_in_the_board_schema_and_can_run_again()
    {
        await using var factory = await postgres.CreateApiAsync();
        await DatabaseMigrator.MigrateAsync(factory.Services, Cancellation);
        await using var scope = factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<BoardDbContext>().Database;

        Assert.False(database.HasPendingModelChanges());
        Assert.Empty(await database.GetPendingMigrationsAsync(Cancellation));
        Assert.Equal(
            "board.__ef_migrations_history,board.account,board.account_link,board.checklist_item,board.condition,"
            + "board.item_event,board.item_link,board.item_source,board.phase,board.project,board.rate_limit,board.repository,board.session,"
            + "board.work_item",
            await RunAsync(factory, "ConnectionString", ListTables));
    }

    [Fact]
    public async Task Neither_api_role_can_create_a_table_outside_the_board_schema()
    {
        await using var factory = await postgres.CreateApiAsync();

        await AssertDeniedAsync(factory, "ConnectionString", "CREATE TABLE public.extra (id integer)");
        await AssertDeniedAsync(factory, "MigrationConnectionString", "CREATE TABLE public.extra (id integer)");
    }

    [Fact]
    public async Task Runtime_role_reads_and_writes_rows_and_changes_no_table()
    {
        await using var factory = await postgres.CreateApiAsync();
        await RunAsync(factory, "MigrationConnectionString", "CREATE TABLE board.sample (id integer)");

        await RunAsync(factory, "ConnectionString", "INSERT INTO board.sample VALUES (1)");
        await RunAsync(factory, "ConnectionString", "UPDATE board.sample SET id = 2");
        Assert.Equal(2, await RunAsync(factory, "ConnectionString", "SELECT id FROM board.sample"));
        await RunAsync(factory, "ConnectionString", "DELETE FROM board.sample");

        await AssertDeniedAsync(factory, "ConnectionString", "DROP TABLE board.sample");
        await AssertDeniedAsync(factory, "ConnectionString", "CREATE TABLE board.extra (id integer)");
        await AssertDeniedAsync(factory, "ConnectionString", "DELETE FROM board.__ef_migrations_history");
    }

    [Fact]
    public async Task Setup_file_can_run_again_after_the_migrations()
    {
        await using var factory = await postgres.CreateApiAsync();
        var name = new NpgsqlConnectionStringBuilder(factory.Settings["Database:ConnectionString"]).Database!;

        await postgres.RunSetupAsync(name);

        await AssertDeniedAsync(factory, "ConnectionString", "DELETE FROM board.__ef_migrations_history");
    }

    private static async Task AssertDeniedAsync(ApiFactory factory, string setting, string sql)
    {
        var exception = await Assert.ThrowsAsync<PostgresException>(() => RunAsync(factory, setting, sql));

        Assert.Equal(PostgresErrorCodes.InsufficientPrivilege, exception.SqlState);
    }

    private static async Task<object?> RunAsync(ApiFactory factory, string setting, string sql)
    {
        await using var source = NpgsqlDataSource.Create(factory.Settings[$"Database:{setting}"]);
        await using var command = source.CreateCommand(sql);

        return await command.ExecuteScalarAsync(Cancellation);
    }
}
