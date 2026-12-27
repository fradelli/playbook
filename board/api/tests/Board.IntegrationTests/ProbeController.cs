using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace Board.IntegrationTests;

/// <summary>Endpoints that exist only in tests, to reach the foundation without a real endpoint.</summary>
[ApiController]
[Route("test")]
public sealed class ProbeController : ControllerBase
{
    [HttpGet("unexpected")]
    public IActionResult Unexpected() => throw new InvalidOperationException("person@example.com");

    [HttpPost("validation")]
    public IActionResult Validation(ValidationBody body) => Ok(body);

    [HttpGet("caller")]
    public string Caller() => $"{HttpContext.Connection.RemoteIpAddress} {Request.Scheme} {Request.Host}";
}

public sealed record ValidationBody([Required] string? Name);
