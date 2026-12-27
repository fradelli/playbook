using Board.Application.Access;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.Features;

namespace Board.Api.Access;

internal static class AccessSetup
{
    public static IServiceCollection AddAccessControl(this IServiceCollection services)
    {
        // With one scheme, the framework would check the session on every request, also for a health check.
        AppContext.SetSwitch("Microsoft.AspNetCore.Authentication.SuppressAutoDefaultScheme", true);

        services
            .AddAuthentication()
            .AddScheme<AuthenticationSchemeOptions, SessionAuthenticationHandler>(
                SessionAuthenticationHandler.SchemeName,
                configureOptions: null);
        services.AddAuthorizationBuilder().SetDefaultPolicy(
            new AuthorizationPolicyBuilder(SessionAuthenticationHandler.SchemeName)
                .RequireAuthenticatedUser()
                .AddRequirements(new RoleRequirement())
                .Build());
        services.AddSingleton<SessionCookie>();

        return services;
    }

    /// <summary>Every operation needs a session, unless it has <c>[AllowAnonymous]</c>.</summary>
    public static void RequireSession(this ControllerActionEndpointConventionBuilder endpoints) =>
        endpoints.Add(endpoint =>
        {
            if (!endpoint.Metadata.OfType<IAllowAnonymous>().Any())
            {
                endpoint.Metadata.Add(new AuthorizeAttribute());
            }
        });

    /// <summary>Returns the session of an operation that needs one.</summary>
    public static CurrentSession GetCurrentSession(this HttpContext context) =>
        context.Features.GetRequiredFeature<CurrentSession>();
}
