using Microsoft.Extensions.Options;

namespace Board.Infrastructure.Persistence;

public sealed class DatabaseMigrationOptionsValidator : IValidateOptions<DatabaseMigrationOptions>
{
    public ValidateOptionsResult Validate(string? name, DatabaseMigrationOptions options)
    {
        ArgumentNullException.ThrowIfNull(options);

        return ConnectionStringRule.Validate("Database__MigrationConnectionString", options.MigrationConnectionString);
    }
}
