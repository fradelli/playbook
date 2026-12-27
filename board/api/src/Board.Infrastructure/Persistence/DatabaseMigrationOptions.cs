namespace Board.Infrastructure.Persistence;

/// <summary>Only the <c>migrate</c> command reads it, so the running API needs no migration role.</summary>
public sealed class DatabaseMigrationOptions
{
    public string MigrationConnectionString { get; init; } = string.Empty;
}
