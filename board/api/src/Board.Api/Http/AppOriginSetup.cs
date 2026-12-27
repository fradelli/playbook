using Microsoft.Extensions.Options;

namespace Board.Api.Http;

internal static class AppOriginSetup
{
    public static IServiceCollection AddAppOrigin(this IServiceCollection services)
    {
        services.AddOptions<AppOptions>().BindConfiguration(AppOptions.SectionName).ValidateOnStart();
        services.AddSingleton<IValidateOptions<AppOptions>, AppOptionsValidator>();

        return services;
    }
}
