using System.Globalization;
using Board.Application.Errors;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Errors;

internal static class ApplicationErrorExtensions
{
    /// <summary>Turns the expected error of a use case into Problem Details.</summary>
    public static ObjectResult ToProblem(this ControllerBase controller, ApplicationError error)
    {
        var problem = controller.ProblemDetailsFactory.CreateProblemDetails(
            controller.HttpContext,
            error.Kind.GetStatus(),
            detail: error.Message);
        problem.Extensions[ProblemMetadata.CodeKey] = error.Code;

        if (error.ItemKeys is { } keys)
        {
            problem.Extensions["itemKeys"] = keys;
        }

        if (error.RetryAfter is { } wait)
        {
            controller.Response.Headers.RetryAfter =
                Math.Ceiling(wait.TotalSeconds).ToString(CultureInfo.InvariantCulture);
        }

        return new ObjectResult(problem) { StatusCode = problem.Status };
    }

    /// <summary>Answers with an expected error outside a controller.</summary>
    public static Task WriteErrorAsync(
        this IProblemDetailsService problemDetails,
        HttpContext context,
        ApplicationError error)
    {
        context.Response.StatusCode = error.Kind.GetStatus();

        var problem = new ProblemDetailsContext { HttpContext = context };
        problem.ProblemDetails.Status = context.Response.StatusCode;
        problem.ProblemDetails.Detail = error.Message;
        problem.ProblemDetails.Extensions[ProblemMetadata.CodeKey] = error.Code;

        return problemDetails.WriteAsync(problem).AsTask();
    }

    public static int GetStatus(this ErrorKind kind) => kind switch
    {
        ErrorKind.Invalid => StatusCodes.Status400BadRequest,
        ErrorKind.Unauthorized => StatusCodes.Status401Unauthorized,
        ErrorKind.Forbidden => StatusCodes.Status403Forbidden,
        ErrorKind.NotFound => StatusCodes.Status404NotFound,
        ErrorKind.Conflict => StatusCodes.Status409Conflict,
        ErrorKind.Gone => StatusCodes.Status410Gone,
        ErrorKind.RuleViolation => StatusCodes.Status422UnprocessableEntity,
        ErrorKind.RateLimited => StatusCodes.Status429TooManyRequests,
        ErrorKind.Unavailable => StatusCodes.Status503ServiceUnavailable,
        _ => throw new ArgumentOutOfRangeException(nameof(kind), kind, "Unknown error kind."),
    };
}
