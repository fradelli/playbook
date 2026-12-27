using Board.Api.Http;
using Board.Application.Access;
using Board.Domain.Access;
using Microsoft.Extensions.Options;

namespace Board.Api.Access;

/// <summary>What an operator runs on the server to create the first administrator, or to recover one.</summary>
internal static class CreateAdministratorCommand
{
    public const string Name = "create-admin";

    /// <summary>
    /// Reads from the input and not from arguments, which the shell history and the process list would show.
    /// Returns the exit code.
    /// </summary>
    public static async Task<int> RunAsync(IServiceProvider services, TextReader input, TextWriter output)
    {
        await output.WriteAsync("Username: ");

        if (Username.Normalize(await input.ReadLineAsync() ?? string.Empty) is not { } username)
        {
            await output.WriteLineAsync("Use 3 to 32 letters without accents, digits, dots, hyphens, or underscores.");

            return 1;
        }

        await output.WriteAsync("Name to show: ");
        var displayName = (await input.ReadLineAsync() ?? string.Empty).Trim();

        if (displayName.Length is 0 or > Account.DisplayNameMaximumLength)
        {
            await output.WriteLineAsync($"Use 1 to {Account.DisplayNameMaximumLength} characters.");

            return 1;
        }

        await using var scope = services.CreateAsyncScope();
        var result = await scope.ServiceProvider.GetRequiredService<CreateAdministrator>()
            .ExecuteAsync(username, displayName, CancellationToken.None);

        if (!result.IsSuccess)
        {
            await output.WriteLineAsync(result.Error.Message);

            return 1;
        }

        var app = services.GetRequiredService<IOptions<AppOptions>>().Value;
        await output.WriteLineAsync($"Open this link once, until {result.Value.ExpiresAt:u}, to set the password:");
        await output.WriteLineAsync(PasswordLinkUrl.Create(app, result.Value));

        return 0;
    }
}
