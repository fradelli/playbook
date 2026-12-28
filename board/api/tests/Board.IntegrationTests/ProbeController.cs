using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Board.IntegrationTests;

/// <summary>Endpoints that exist only in tests, to reach the foundation without a real endpoint.</summary>
[AllowAnonymous]
[ApiController]
[Route("api/test")]
public sealed class ProbeController : ControllerBase
{
    [HttpGet("unexpected")]
    public IActionResult Unexpected() => throw new InvalidOperationException("person@example.com");

    [HttpPost("validation")]
    public IActionResult Validation(ValidationBody body) => Ok(body);

    [HttpGet("caller")]
    public string Caller() => $"{HttpContext.Connection.RemoteIpAddress} {Request.Scheme} {Request.Host}";
}

/// <summary>Operations that set nothing about access, as a new one whose author forgot it.</summary>
[ApiController]
[Route("api/test/plain")]
public sealed class PlainController : ControllerBase
{
    [HttpGet]
    public IActionResult Read() => NoContent();

    [HttpPost]
    public IActionResult Write() => NoContent();
}

public sealed record ValidationBody([Required] string? Name);
