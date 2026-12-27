using Board.Domain.Access;

namespace Board.Api.Access;

/// <summary>
/// Sets the role that an operation needs. Without it, a read needs <see cref="AccountRole.Reader"/> and a
/// write needs <see cref="AccountRole.Member"/>, so a new write never opens to readers by accident.
/// </summary>
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
internal sealed class RequireRoleAttribute(AccountRole role) : Attribute
{
    public AccountRole Role { get; } = role;
}
