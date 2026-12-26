using Board.Api.Errors;
using Microsoft.AspNetCore.OpenApi;
using Microsoft.OpenApi;

namespace Board.Api.OpenApi;

internal static class OpenApiSetup
{
    public const string DocumentName = "board-api";

    public static IServiceCollection AddContract(this IServiceCollection services) =>
        services.AddOpenApi(DocumentName, options =>
        {
            options.OpenApiVersion = OpenApiSpecVersion.OpenApi3_1;
            options.AddDocumentTransformer((document, _, _) =>
            {
                document.Info = new OpenApiInfo { Title = "Board API", Version = "1.0.0" };
                document.Servers = [];

                return Task.CompletedTask;
            });
            options.AddOperationTransformer(AddDefaultErrorAsync);
        });

    /// <summary>Every operation can fail with the same error body, such as a 400 or a 500.</summary>
    private static async Task AddDefaultErrorAsync(
        OpenApiOperation operation,
        OpenApiOperationTransformerContext context,
        CancellationToken cancellationToken)
    {
        var schema = await context.GetOrCreateSchemaAsync(typeof(ApiProblem), null, cancellationToken);
        context.Document!.AddComponent(nameof(ApiProblem), schema);

        operation.Responses ??= [];
        operation.Responses.TryAdd("default", new OpenApiResponse
        {
            Description = "Error",
            Content = new Dictionary<string, OpenApiMediaType>
            {
                ["application/problem+json"] = new()
                {
                    Schema = new OpenApiSchemaReference(nameof(ApiProblem), context.Document),
                },
            },
        });
    }
}
