using Microsoft.Extensions.Options;
using Npgsql;

namespace Board.Infrastructure.Persistence;

/// <summary>Names the variable that is wrong and never its value, which holds a password.</summary>
internal static class ConnectionStringRule
{
    public static ValidateOptionsResult Validate(string variable, string connectionString)
    {
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            return ValidateOptionsResult.Fail($"{variable} is required.");
        }

        try
        {
            var builder = new NpgsqlConnectionStringBuilder(connectionString);

            return string.IsNullOrWhiteSpace(builder.Host) || string.IsNullOrWhiteSpace(builder.Database)
                ? ValidateOptionsResult.Fail($"{variable} must name a host and a database.")
                : ValidateOptionsResult.Success;
        }
        catch (ArgumentException)
        {
            return ValidateOptionsResult.Fail($"{variable} is not a valid PostgreSQL connection string.");
        }
    }
}
