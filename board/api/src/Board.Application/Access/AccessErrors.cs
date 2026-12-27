using Board.Application.Errors;

namespace Board.Application.Access;

public static class AccessErrors
{
    /// <summary>One answer for every cause, so it does not tell whether a token or an account exists.</summary>
    public static ApplicationError InvalidSession { get; } =
        new(ErrorKind.Unauthorized, "invalid_session", "Sign in to continue.");

    /// <summary>One answer for an unknown username, a wrong password, and an account that cannot sign in.</summary>
    public static ApplicationError InvalidCredentials { get; } =
        new(ErrorKind.Unauthorized, "invalid_credentials", "The username or the password is wrong.");

    public static ApplicationError RoleNotAllowed { get; } =
        new(ErrorKind.Forbidden, ErrorCodes.Forbidden, "The role of the account does not allow this operation.");

    public static ApplicationError InvalidLink { get; } =
        new(ErrorKind.Unauthorized, "invalid_link", "The link is not valid.");

    public static ApplicationError LinkAlreadyUsed { get; } =
        new(ErrorKind.Conflict, "link_already_used", "The link has already been used.");

    public static ApplicationError LinkExpired { get; } =
        new(ErrorKind.Gone, "link_expired", "The link has expired.");

    public static ApplicationError WeakPassword { get; } =
        new(ErrorKind.Invalid, "weak_password", "The password is little more than the username.");

    public static ApplicationError AccountNotFound { get; } =
        new(ErrorKind.NotFound, "account_not_found", "The account does not exist.");

    public static ApplicationError AccountDisabled { get; } =
        new(ErrorKind.Conflict, "account_disabled", "Enable the account first.");

    public static ApplicationError UsernameTaken { get; } =
        new(ErrorKind.Conflict, "username_taken", "Another account has this username.");

    public static ApplicationError LastAdministrator { get; } =
        new(ErrorKind.RuleViolation, "last_administrator", "The board needs one administrator who can sign in.");

    public static ApplicationError AdministratorExists { get; } =
        new(ErrorKind.Conflict, "administrator_exists", "The board already has an administrator.");

    public static ApplicationError TooManyRequests(TimeSpan retryAfter) =>
        new(ErrorKind.RateLimited, ErrorCodes.RateLimited, "Too many requests.", retryAfter);
}
