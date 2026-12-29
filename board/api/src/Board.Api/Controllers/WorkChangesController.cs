using Board.Api.Access;
using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Application.Results;
using Board.Application.Work;
using Board.Domain.Access;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Controllers;

/// <summary>Each operation answers with the item after the change.</summary>
[ApiController]
[ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
[ProducesResponseType<ApiProblem>(StatusCodes.Status403Forbidden, "application/problem+json")]
[RequireRole(AccountRole.Member)]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
[Route("api")]
[Tags("Work")]
public sealed class WorkChangesController(ChangeWorkItem change, ReadWorkItem item) : ControllerBase
{
    [HttpGet("assignees", Name = "listAssignees")]
    [EndpointSummary("List the accounts that can receive an item, by name")]
    [ProducesResponseType<IReadOnlyList<AssigneeResponse>>(StatusCodes.Status200OK, "application/json")]
    public async Task<IActionResult> ListAssignees(CancellationToken cancellationToken) =>
        Ok((await change.ListAssigneesAsync(cancellationToken)).Select(AssigneeResponse.From).ToList());

    [Consumes("application/json")]
    [HttpPut("work-items/{key}/status", Name = "changeWorkItemStatus")]
    [EndpointSummary("Move an item to another status")]
    [EndpointDescription("A refusal names the rule in its code, and the items that cause it in itemKeys.")]
    [ProducesResponseType<WorkItemResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> ChangeStatus(
        string key,
        ChangeStatusRequest body,
        CancellationToken cancellationToken) =>
        await ToAnswerAsync(
            await change.MoveAsync(GetTarget(key, body), body.ToChange(), cancellationToken),
            cancellationToken);

    [Consumes("application/json")]
    [HttpPut("work-items/{key}/priority", Name = "changeWorkItemPriority")]
    [EndpointSummary("Change the priority of an open item")]
    [ProducesResponseType<WorkItemResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> ChangePriority(
        string key,
        ChangePriorityRequest body,
        CancellationToken cancellationToken) =>
        await ToAnswerAsync(
            await change.PrioritizeAsync(GetTarget(key, body), body.Priority, body.RaisesDependencies, cancellationToken),
            cancellationToken);

    [Consumes("application/json")]
    [HttpPut("work-items/{key}/order", Name = "changeWorkItemOrder")]
    [EndpointSummary("Change the place of an open item, and its status and priority with it")]
    [EndpointDescription("Everything changes or nothing does. The place is among the open items of the priority.")]
    [ProducesResponseType<WorkItemResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> ChangeOrder(
        string key,
        ChangeOrderRequest body,
        CancellationToken cancellationToken) =>
        await ToAnswerAsync(
            await change.PlaceAsync(GetTarget(key, body), body.ToChange(), cancellationToken),
            cancellationToken);

    [Consumes("application/json")]
    [HttpPut("work-items/{key}/details", Name = "changeWorkItemDetails")]
    [EndpointSummary("Replace the assignee, the branch, and the next action")]
    [ProducesResponseType<WorkItemResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status409Conflict, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status422UnprocessableEntity, "application/problem+json")]
    public async Task<IActionResult> ChangeDetails(
        string key,
        ChangeDetailsRequest body,
        CancellationToken cancellationToken) =>
        await ToAnswerAsync(
            await change.EditAsync(
                GetTarget(key, body),
                new WorkDetails(body.AssigneeUsername, body.Branch, body.NextAction),
                cancellationToken),
            cancellationToken);

    private ChangeTarget GetTarget(string key, VersionedRequest body) =>
        new(key, body.Version, HttpContext.GetCurrentSession().Account.Id);

    private async Task<IActionResult> ToAnswerAsync(Result<string> result, CancellationToken cancellationToken)
    {
        if (!result.IsSuccess)
        {
            return this.ToProblem(result.Error);
        }

        var details = await item.GetAsync(result.Value, cancellationToken);

        return details.IsSuccess ? Ok(WorkItemResponse.From(details.Value)) : this.ToProblem(details.Error);
    }
}
