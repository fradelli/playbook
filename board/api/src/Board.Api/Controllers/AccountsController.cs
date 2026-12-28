using Board.Api.Access;
using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Api.Http;
using Board.Application.Access;
using Board.Application.Results;
using Board.Domain.Access;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace Board.Api.Controllers;

[ApiController]
[ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
[ProducesResponseType<ApiProblem>(StatusCodes.Status403Forbidden, "application/problem+json")]
[RequireRole(AccountRole.Admin)]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
[Route("api/accounts")]
[Tags("Accounts")]
public sealed class AccountsController(ManageAccounts accounts) : ControllerBase
{
    [HttpGet(Name = "listAccounts")]
    [EndpointSummary("List the accounts by username")]
    [ProducesResponseType<IReadOnlyList<AccountResponse>>(StatusCodes.Status200OK, "application/json")]
    public async Task<IActionResult> List([FromServices] IAccountStore store, CancellationToken cancellationToken) =>
        Ok((await store.ListAsync(cancellationToken)).Select(AccountResponse.From).ToList());

    [Consumes("application/json")]
    [HttpPost(Name = "createAccount")]
    [EndpointSummary("Create an account and the link that sets its password")]
    [ProducesResponseType<CreatedAccountResponse>(StatusCodes.Status201Created, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    public async Task<IActionResult> Create(
        CreateAccountRequest body,
        [FromServices] IOptions<AppOptions> app,
        CancellationToken cancellationToken)
    {
        if (Username.Normalize(body.Username) is not { } username)
        {
            ModelState.AddModelError(nameof(body.Username), "The username has a character that is not allowed.");

            return ValidationProblem();
        }

        var result = await accounts.CreateAsync(username, body.DisplayName.Trim(), body.Role, cancellationToken);

        return result.IsSuccess
            ? StatusCode(
                StatusCodes.Status201Created,
                new CreatedAccountResponse(AccountResponse.From(result.Value.Account), ToLink(app, result.Value)))
            : this.ToProblem(result.Error);
    }

    [HttpPost("{id:guid}/password-link", Name = "createPasswordLink")]
    [EndpointSummary("Create a link that sets a new password")]
    [EndpointDescription("It replaces the previous unused link. The current password works until the user uses it.")]
    [ProducesResponseType<PasswordLinkResponse>(StatusCodes.Status201Created, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    public async Task<IActionResult> CreatePasswordLink(
        Guid id,
        [FromServices] IOptions<AppOptions> app,
        CancellationToken cancellationToken)
    {
        var result = await accounts.IssueLinkAsync(id, cancellationToken);

        return result.IsSuccess
            ? StatusCode(StatusCodes.Status201Created, ToLink(app, result.Value))
            : this.ToProblem(result.Error);
    }

    [Consumes("application/json")]
    [HttpPut("{id:guid}/role", Name = "changeAccountRole")]
    [EndpointSummary("Change what an account may do")]
    [EndpointDescription("It counts from the next request of the account.")]
    [ProducesResponseType<AccountResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> ChangeRole(
        Guid id,
        ChangeRoleRequest body,
        CancellationToken cancellationToken) =>
        ToAnswer(await accounts.ChangeRoleAsync(id, body.Role, cancellationToken));

    [HttpPost("{id:guid}/disable", Name = "disableAccount")]
    [EndpointSummary("Stop an account and end its sessions")]
    [ProducesResponseType<AccountResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> Disable(Guid id, CancellationToken cancellationToken) =>
        ToAnswer(await accounts.DisableAsync(id, cancellationToken));

    [HttpPost("{id:guid}/enable", Name = "enableAccount")]
    [EndpointSummary("Let a disabled account sign in again")]
    [ProducesResponseType<AccountResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    public async Task<IActionResult> Enable(Guid id, CancellationToken cancellationToken) =>
        ToAnswer(await accounts.EnableAsync(id, cancellationToken));

    private static PasswordLinkResponse ToLink(IOptions<AppOptions> app, IssuedLink link) =>
        new(PasswordLinkUrl.Create(app.Value, link), link.ExpiresAt);

    private IActionResult ToAnswer(Result<Account> result) =>
        result.IsSuccess ? Ok(AccountResponse.From(result.Value)) : this.ToProblem(result.Error);
}
