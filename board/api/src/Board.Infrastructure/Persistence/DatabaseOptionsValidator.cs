using Microsoft.Extensions.Options;

namespace Board.Infrastructure.Persistence;

public sealed class DatabaseOptionsValidator : IValidateOptions<DatabaseOptions>
{
    public ValidateOptionsResult Validate(string? name, DatabaseOptions options)
    {
        ArgumentNullException.ThrowIfNull(options);

        return ConnectionStringRule.Validate("Database__ConnectionString", options.ConnectionString);
    }
}
