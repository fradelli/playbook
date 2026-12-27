using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Application.Errors;
using Board.Application.Health;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Controllers;

[AllowAnonymous]
[ApiController]
[Route("health")]
[Tags("Health")]
public sealed class HealthController(IReadinessProbe readiness) : ControllerBase
{
    private static readonly ApplicationError _notReady =
        new(ErrorKind.Unavailable, ErrorCodes.ServiceUnavailable, "A required dependency is unavailable.");

    [HttpGet("live", Name = "getLiveness")]
    [EndpointSummary("Check whether the API process is running")]
    [ProducesResponseType<HealthResponse>(StatusCodes.Status200OK, "application/json")]
    public IActionResult GetLiveness() => Ok(HealthResponse.Ok);

    [HttpGet("ready", Name = "getReadiness")]
    [EndpointSummary("Check whether the API can receive application traffic")]
    [ProducesResponseType<HealthResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status503ServiceUnavailable, "application/problem+json")]
    public async Task<IActionResult> GetReadiness(CancellationToken cancellationToken) =>
        await readiness.IsReadyAsync(cancellationToken) ? Ok(HealthResponse.Ok) : this.ToProblem(_notReady);
}
