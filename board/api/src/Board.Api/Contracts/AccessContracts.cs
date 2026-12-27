using System.ComponentModel.DataAnnotations;
using Board.Application.Access;
using Board.Domain.Access;

namespace Board.Api.Contracts;

public sealed record SignInRequest
{
    [Required]
    [MaxLength(64)]
    public required string Username { get; init; }

    [Required]
    [MaxLength(SetPassword.PasswordMaximumLength)]
    public required string Password { get; init; }
}

public sealed record SetPasswordRequest
{
    /// <summary>The value after <c>#token=</c> in the link.</summary>
    [Required]
    [StringLength(256, MinimumLength = 32)]
    public required string Token { get; init; }

    [Required]
    [StringLength(SetPassword.PasswordMaximumLength, MinimumLength = SetPassword.PasswordMinimumLength)]
    public required string Password { get; init; }
}

public sealed record CreateAccountRequest
{
    /// <summary>Letters without accents, digits, dots, hyphens, and underscores. Stored in lower case.</summary>
    [Required]
    [StringLength(Domain.Access.Username.MaximumLength, MinimumLength = 3)]
    public required string Username { get; init; }

    [Required]
    [MaxLength(Account.DisplayNameMaximumLength)]
    public required string DisplayName { get; init; }

    public required AccountRole Role { get; init; }
}

public sealed record ChangeRoleRequest
{
    public required AccountRole Role { get; init; }
}

internal sealed record SessionResponse(
    [property: Required] Guid AccountId,
    [property: Required] string Username,
    [property: Required] string DisplayName,
    [property: Required] AccountRole Role)
{
    public static SessionResponse From(Account account) =>
        new(account.Id, account.Username, account.DisplayName, account.Role);
}

/// <param name="Id">Never changes.</param>
/// <param name="Username">Used to sign in.</param>
/// <param name="DisplayName">The name that the pages show.</param>
/// <param name="Role">What the account may do.</param>
/// <param name="HasPassword">False until the user uses the first link.</param>
/// <param name="CreatedAt">When an administrator created it.</param>
/// <param name="DisabledAt">Null while the account can be used.</param>
internal sealed record AccountResponse(
    [property: Required] Guid Id,
    [property: Required] string Username,
    [property: Required] string DisplayName,
    [property: Required] AccountRole Role,
    [property: Required] bool HasPassword,
    [property: Required] DateTimeOffset CreatedAt,
    DateTimeOffset? DisabledAt)
{
    public static AccountResponse From(Account account) => new(
        account.Id,
        account.Username,
        account.DisplayName,
        account.Role,
        account.PasswordHash is not null,
        account.CreatedAt,
        account.DisabledAt);
}

/// <param name="Url">Works once. The API shows it only in this answer.</param>
/// <param name="ExpiresAt">When the link stops working.</param>
internal sealed record PasswordLinkResponse(
    [property: Required] string Url,
    [property: Required] DateTimeOffset ExpiresAt);

internal sealed record CreatedAccountResponse(
    [property: Required] AccountResponse Account,
    [property: Required] PasswordLinkResponse Link);
