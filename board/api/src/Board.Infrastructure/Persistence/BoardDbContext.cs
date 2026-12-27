using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Persistence;

/// <summary>Maps the <c>board</c> schema, the only one that the API uses.</summary>
internal sealed class BoardDbContext(DbContextOptions<BoardDbContext> options) : DbContext(options)
{
    public const string Schema = "board";
    public const string HistoryTable = "__ef_migrations_history";

    // Configurations are applied one by one: scanning an assembly that has none logs a warning.
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema(Schema);
    }
}
