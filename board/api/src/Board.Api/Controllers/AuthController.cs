using Board.Api.Access;
using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Api.Http;
using Board.Application.Access;
using Board.Domain.Access;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Controllers;

[ApiController]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
[Route("api/auth")]
[Tags("Auth")]
public sealed class AuthController(SessionCookie cookie) : ControllerBase
{
    [AllowAnonymous]
    [Consumes("application/json")]
    [HttpPost("sign-in", Name = "signIn")]
    [EndpointSummary("Sign in with a username and a password")]
    [EndpointDescription("Sets the session cookie. Every refusal of the credentials has the same answer.")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status429TooManyRequests, "application/problem+json")]
    public async Task<IActionResult> SignInWithPassword(
        SignInRequest body,
        [FromServices] SignIn signIn,
        CancellationToken cancellationToken)
    {
        var result = await signIn.ExecuteAsync(
            body.Username,
            body.Password,
            HttpContext.GetClientAddress(),
            cancellationToken);

        if (!result.IsSuccess)
        {
            return this.ToProblem(result.Error);
        }

        cookie.Write(Response, result.Value);

        return NoContent();
    }

    [AllowAnonymous]
    [Consumes("application/json")]
    [HttpPost("set-password", Name = "setPassword")]
    [EndpointSummary("Set a password with a link")]
    [EndpointDescription("The link works once. Every session of the account ends, and the user signs in after it.")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status410Gone, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status429TooManyRequests, "application/problem+json")]
    public async Task<IActionResult> UsePasswordLink(
        SetPasswordRequest body,
        [FromServices] SetPassword setPassword,
        CancellationToken cancellationToken) =>
        await setPassword.ExecuteAsync(
            body.Token,
            body.Password,
            HttpContext.GetClientAddress(),
            cancellationToken) is { } error
            ? this.ToProblem(error)
            : NoContent();

    [HttpGet("session", Name = "getSession")]
    [EndpointSummary("Check the session and get its account")]
    [ProducesResponseType<SessionResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
    public IActionResult GetSession() => Ok(SessionResponse.From(HttpContext.GetCurrentSession().Account));

    [HttpPost("sign-out", Name = "signOut")]
    [RequireRole(AccountRole.Reader)]
    [EndpointSummary("End the session in use")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
    public async Task<IActionResult> EndSession([FromServices] SignOut signOut, CancellationToken cancellationToken)
    {
        await signOut.ExecuteAsync(HttpContext.GetCurrentSession().SessionId, cancellationToken);
        cookie.Clear(Response);

        return NoContent();
    }
}
