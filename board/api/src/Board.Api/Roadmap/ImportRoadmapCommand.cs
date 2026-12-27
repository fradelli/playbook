using System.Text.Json;
using System.Text.Json.Serialization;
using Board.Application.Roadmap;
using Microsoft.EntityFrameworkCore;

namespace Board.Api.Roadmap;

/// <summary>Copies the roadmap of a file to the database, and prints a report in Markdown.</summary>
internal static class ImportRoadmapCommand
{
    public const string Name = "import-roadmap";
    private const string Trial = "--trial";

    private static readonly JsonSerializerOptions _json = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.SnakeCaseLower, allowIntegerValues: false) },
        NumberHandling = JsonNumberHandling.Strict,
        RespectNullableAnnotations = true,
        RespectRequiredConstructorParameters = true,
        UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow,
    };

    /// <summary>Returns the exit code: 0 only when the import, or its trial, found no difference.</summary>
    public static async Task<int> RunAsync(IServiceProvider services, string[] options, TextWriter output)
    {
        if (options is not ([_] or [_, Trial]) || options[0] == Trial)
        {
            await output.WriteLineAsync($"Nothing was saved. Usage: {Name} <file> [{Trial}]");

            return 1;
        }

        var path = options[0];
        var isTrial = options.Length > 1;
        RoadmapFile file;

        try
        {
            await using var stream = File.OpenRead(path);
            file = await JsonSerializer.DeserializeAsync<RoadmapFile>(stream, _json)
                ?? throw new JsonException("The file is empty.");
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException)
        {
            await output.WriteLineAsync($"Nothing was saved. The file cannot be read: {exception.Message}");

            return 1;
        }

        if (RoadmapFileCheck.FindErrors(file) is { Count: > 0 } errors)
        {
            await output.WriteLineAsync("Nothing was saved. The file has errors:");
            await output.WriteLineAsync(string.Join('\n', errors.Select(error => $"- {error}")));

            return 1;
        }

        await using var scope = services.CreateAsyncScope();
        ImportOutcome outcome;

        try
        {
            outcome = await scope.ServiceProvider.GetRequiredService<IRoadmapImporter>()
                .ImportAsync(file, isTrial, CancellationToken.None);
        }
        catch (DbUpdateException exception)
        {
            await output.WriteLineAsync(
                $"Nothing was saved. The database refused the data: {exception.InnerException?.Message}");

            return 1;
        }

        await output.WriteAsync(ImportReport.Write(file, outcome, isTrial));

        return outcome.Differences.Count == 0 ? 0 : 1;
    }
}
