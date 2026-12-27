using Board.Domain.Access;
using Microsoft.AspNetCore.Authorization;

namespace Board.Api.Access;

/// <summary>Checks the role of the session against <see cref="RequireRoleAttribute"/> or its default.</summary>
internal sealed class RoleRequirement : AuthorizationHandler<RoleRequirement, HttpContext>, IAuthorizationRequirement
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        RoleRequirement requirement,
        HttpContext resource)
    {
        if (resource.Features.Get<Application.Access.CurrentSession>() is { } session
            && session.Account.Role >= GetNeededRole(resource))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }

    private static AccountRole GetNeededRole(HttpContext context)
    {
        if (context.GetEndpoint()?.Metadata.GetMetadata<RequireRoleAttribute>() is { } attribute)
        {
            return attribute.Role;
        }

        var method = context.Request.Method;

        return HttpMethods.IsGet(method) || HttpMethods.IsHead(method) ? AccountRole.Reader : AccountRole.Member;
    }
}
