using Board.Api.Access;
using Board.Api.Errors;
using Board.Api.Http;
using Board.Api.Json;
using Board.Api.OpenApi;
using Board.Api.Roadmap;
using Board.Api.WebApp;
using Board.Infrastructure;
using Board.Infrastructure.Persistence;

var builder = WebApplication.CreateBuilder(args);

builder.WebHost.ConfigureKestrel(options => options.AddServerHeader = false);
builder.Logging.ClearProviders();
builder.Logging.AddJsonConsole(options =>
{
    options.IncludeScopes = true;
    options.UseUtcTimestamp = true;
    options.TimestampFormat = "yyyy-MM-ddTHH:mm:ss.fffZ";
});

// Registered before AddProblemDetails, so it is the first writer that the framework asks.
builder.Services.AddSingleton<IProblemDetailsWriter, JsonProblemDetailsWriter>();
builder.Services.AddProblemDetails(options => options.CustomizeProblemDetails = ProblemMetadata.Apply);
builder.Services.AddExceptionHandler<UnexpectedExceptionHandler>();
builder.Services.AddJson();
builder.Services.AddTrustedProxy();
builder.Services.AddAppOrigin();
builder.Services.AddAccessControl();
builder.Services.AddContract();
builder.Services.AddInfrastructure();

var app = builder.Build();

if (args is [ContractFile.Command, var path])
{
    await ContractFile.WriteAsync(app.Services, path);

    return;
}

if (args is [DatabaseMigrator.Command])
{
    await DatabaseMigrator.MigrateAsync(app.Services);

    return;
}

if (args is [CreateAdministratorCommand.Name])
{
    Environment.ExitCode = await CreateAdministratorCommand.RunAsync(app.Services, Console.In, Console.Out);

    return;
}

if (args is [ImportRoadmapCommand.Name, .. var options])
{
    Environment.ExitCode = await ImportRoadmapCommand.RunAsync(app.Services, options, Console.Out);

    return;
}

app.UseForwardedHeaders();
app.UseMiddleware<RequestIdMiddleware>();
app.UseMiddleware<RequestLoggingMiddleware>();
app.UseExceptionHandler();
app.UseStatusCodePages();
app.UseMiddleware<AppOriginMiddleware>();
app.UseWebApp();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers().RequireSession();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

await app.RunAsync();
