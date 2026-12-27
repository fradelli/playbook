namespace Board.Application.Errors;

public enum ErrorKind
{
    Invalid,
    Unauthorized,
    Forbidden,
    NotFound,
    Conflict,
    Gone,
    RuleViolation,
    RateLimited,
    Unavailable,
}
