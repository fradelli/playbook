using System.Security.Claims;
using System.Text.Encodings.Web;
using Board.Api.Errors;
using Board.Application.Access;
using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Options;

namespace Board.Api.Access;

/// <summary>Reads the session cookie and checks the session. A failure answers with Problem Details.</summary>
internal sealed class SessionAuthenticationHandler(
    IOptionsMonitor<AuthenticationSchemeOptions> options,
    ILoggerFactory logger,
    UrlEncoder encoder,
    SessionCookie cookie,
    AuthenticateSession authenticate,
    IProblemDetailsService problemDetails)
    : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    public const string SchemeName = "Session";

    protected override async Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        if (cookie.Read(Request) is not { } token)
        {
            return AuthenticateResult.NoResult();
        }

        var result = await authenticate.ExecuteAsync(token, Context.RequestAborted);

        if (!result.IsSuccess)
        {
            return AuthenticateResult.Fail(result.Error.Code);
        }

        Context.Features.Set(result.Value);

        return AuthenticateResult.Success(
            new AuthenticationTicket(new ClaimsPrincipal(new ClaimsIdentity(SchemeName)), SchemeName));
    }

    protected override Task HandleChallengeAsync(AuthenticationProperties properties) =>
        problemDetails.WriteErrorAsync(Context, AccessErrors.InvalidSession);

    protected override Task HandleForbiddenAsync(AuthenticationProperties properties) =>
        problemDetails.WriteErrorAsync(Context, AccessErrors.RoleNotAllowed);
}
