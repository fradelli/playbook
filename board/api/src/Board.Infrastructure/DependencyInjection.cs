using Board.Application.Access;
using Board.Application.Health;
using Board.Application.Roadmap;
using Board.Application.Transactions;
using Board.Application.Work;
using Board.Infrastructure.Access;
using Board.Infrastructure.Persistence;
using Board.Infrastructure.Roadmap;
using Board.Infrastructure.Work;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using Npgsql;

namespace Board.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        services.AddOptions<DatabaseOptions>().BindConfiguration(DatabaseOptions.SectionName).ValidateOnStart();
        services.AddSingleton<IValidateOptions<DatabaseOptions>, DatabaseOptionsValidator>();
        services.AddOptions<DatabaseMigrationOptions>().BindConfiguration(DatabaseOptions.SectionName);
        services.AddSingleton<IValidateOptions<DatabaseMigrationOptions>, DatabaseMigrationOptionsValidator>();
        services.AddSingleton(provider => CreateDataSource(
            provider.GetRequiredService<IOptions<DatabaseOptions>>().Value.ConnectionString));
        services.AddSingleton<IReadinessProbe, DatabaseReadinessProbe>();
        services.AddDbContext<BoardDbContext>((provider, options) =>
            Configure(options, provider.GetRequiredService<NpgsqlDataSource>()));

        services.AddScoped<IRoadmapImporter, RoadmapImporter>();
        services.AddScoped<IWorkStore, WorkStore>();
        services.AddScoped<ListWorkItems>();
        services.AddScoped<ReadWorkItem>();
        services.AddScoped<ReadNow>();
        services.AddScoped<ReadBoard>();
        services.AddScoped<ReadProjectMap>();
        services.AddScoped<IWorkChangeStore, WorkChangeStore>();
        services.AddScoped<ChangeWorkItem>();

        return services.AddAccess();
    }

    private static IServiceCollection AddAccess(this IServiceCollection services)
    {
        services.AddOptions<AccessOptions>().BindConfiguration(AccessOptions.SectionName).ValidateOnStart();
        services.AddSingleton<IValidateOptions<AccessOptions>, AccessOptionsValidator>();
        services.TryAddSingleton(TimeProvider.System);
        services.AddSingleton<IPasswordHasher, Argon2PasswordHasher>();
        services.AddSingleton<ExpiredDataCleaner>();
        services.AddHostedService(provider => provider.GetRequiredService<ExpiredDataCleaner>());
        services.AddScoped<ITransaction, Transaction>();
        services.AddScoped<IAccountStore, AccountStore>();
        services.AddScoped<ILinkStore, LinkStore>();
        services.AddScoped<IRateLimiter, RateLimiter>();
        services.AddScoped<ISessionStore, SessionStore>();
        services.AddScoped<AuthenticateSession>();
        services.AddScoped<CreateAdministrator>();
        services.AddScoped<LinkIssuer>();
        services.AddScoped<ManageAccounts>();
        services.AddScoped<SetPassword>();
        services.AddScoped<SignIn>();
        services.AddScoped<SignOut>();

        return services;
    }

    internal static void Configure(DbContextOptionsBuilder options, NpgsqlDataSource dataSource) =>
        options
            .UseNpgsql(dataSource, npgsql => npgsql
                .MigrationsHistoryTable(BoardDbContext.HistoryTable, BoardDbContext.Schema))
            .UseSnakeCaseNamingConvention()
            // These events log the exception message, which can carry personal data. The API logs its type.
            .ConfigureWarnings(warnings => warnings.Ignore(
                CoreEventId.QueryIterationFailed,
                CoreEventId.SaveChangesFailed,
                RelationalEventId.CommandError,
                RelationalEventId.ConnectionError));

    internal static NpgsqlDataSource CreateDataSource(string connectionString)
    {
        var connection = new NpgsqlConnectionStringBuilder(connectionString)
        {
            // The container has no Kerberos library, and looking for it writes plain text among the JSON logs.
            GssEncryptionMode = GssEncryptionMode.Disable,
        };

        return NpgsqlDataSource.Create(connection);
    }
}
