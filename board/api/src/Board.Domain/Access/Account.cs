namespace Board.Domain.Access;

/// <summary>One user of the board. An administrator creates it, and nothing deletes it.</summary>
public sealed class Account(
    Guid id,
    string username,
    string displayName,
    AccountRole role,
    DateTimeOffset createdAt)
{
    public const int DisplayNameMaximumLength = 80;

    public Guid Id { get; private set; } = id;

    /// <summary>In the form of <see cref="Access.Username"/>.</summary>
    public string Username { get; private set; } = username;

    public string DisplayName { get; private set; } = displayName;

    public AccountRole Role { get; private set; } = role;

    /// <summary>Null until the user sets the first password. Without one, the account cannot sign in.</summary>
    public string? PasswordHash { get; private set; }

    public DateTimeOffset CreatedAt { get; private set; } = createdAt;

    public DateTimeOffset? DisabledAt { get; private set; }

    public bool IsEnabled => DisabledAt is null;

    /// <summary>The board always keeps one of these. An administrator without a password cannot sign in yet.</summary>
    public bool IsWorkingAdministrator => Role == AccountRole.Admin && IsEnabled && PasswordHash is not null;

    public void ChangeRole(AccountRole role) => Role = role;

    public void SetPassword(string passwordHash) => PasswordHash = passwordHash;

    public void Disable(DateTimeOffset now) => DisabledAt ??= now;

    public void Enable() => DisabledAt = null;
}
