using System.ComponentModel.DataAnnotations;
using Board.Api.Access;
using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Application.Work;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Controllers;

[ApiController]
[ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
[Route("api")]
[Tags("Work")]
public sealed class WorkController(ReadWorkItem item) : ControllerBase
{
    private Guid AccountId => HttpContext.GetCurrentSession().Account.Id;

    [HttpGet("projects", Name = "listProjects")]
    [EndpointSummary("List the projects by name")]
    [ProducesResponseType<IReadOnlyList<ProjectResponse>>(StatusCodes.Status200OK, "application/json")]
    public async Task<IActionResult> ListProjects(
        [FromServices] IWorkStore store,
        CancellationToken cancellationToken) =>
        Ok((await store.ListProjectsAsync(cancellationToken)).Select(ProjectResponse.From).ToList());

    [HttpGet("work-items", Name = "listWorkItems")]
    [EndpointSummary("List the epics, stories, and tasks that pass every filter")]
    [EndpointDescription("Finished items enter only up to finishedLimit, and the answer says how many stayed out.")]
    [ProducesResponseType<WorkListResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    public async Task<IActionResult> List(
        [FromServices] ListWorkItems workItems,
        [FromQuery] WorkFilters filters,
        CancellationToken cancellationToken,
        [FromQuery, Range(0, 5000)] int finishedLimit = 50) =>
        Ok(WorkListResponse.From(
            await workItems.ListAsync(filters.ToQuery(AccountId, finishedLimit), cancellationToken)));

    [HttpGet("now", Name = "getNow")]
    [EndpointSummary("Read what to do next, among the stories and tasks that pass every filter")]
    [ProducesResponseType<WorkNowResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    public async Task<IActionResult> GetNow(
        [FromServices] ReadNow now,
        [FromQuery] WorkFilters filters,
        CancellationToken cancellationToken) =>
        Ok(WorkNowResponse.From(await now.ReadAsync(filters.ToQuery(AccountId), cancellationToken)));

    [HttpGet("board", Name = "getBoard")]
    [EndpointSummary("Read the stories and tasks that pass every filter, by status")]
    [EndpointDescription("Without a status in the filters, the answer has every column except the cancelled items.")]
    [ProducesResponseType<WorkBoardResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    public async Task<IActionResult> GetBoard(
        [FromServices] ReadBoard board,
        [FromQuery] WorkFilters filters,
        CancellationToken cancellationToken,
        [FromQuery, Range(0, 5000)] int finishedLimit = 10) =>
        Ok(WorkBoardResponse.From(
            await board.ReadAsync(filters.ToQuery(AccountId, finishedLimit), cancellationToken)));

    [HttpGet("map", Name = "getMap")]
    [EndpointSummary("Read the epics of one project by area and phase, with the links between them")]
    [EndpointDescription("The project is required. The other filters mark the epics that pass, and take none out.")]
    [ProducesResponseType<ProjectMapResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    public async Task<IActionResult> GetMap(
        [FromServices] ReadProjectMap map,
        [FromQuery] WorkFilters filters,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(filters.Project))
        {
            ModelState.AddModelError("project", "The map needs a project.");

            return ValidationProblem();
        }

        var result = await map.ReadAsync(filters.Project, filters.ToQuery(AccountId), cancellationToken);

        return result.IsSuccess ? Ok(ProjectMapResponse.From(result.Value)) : this.ToProblem(result.Error);
    }

    [HttpGet("work-items/{key}", Name = "getWorkItem")]
    [EndpointSummary("Read one epic, story, or task")]
    [ProducesResponseType<WorkItemResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    public async Task<IActionResult> Get(string key, CancellationToken cancellationToken)
    {
        var result = await item.GetAsync(key, cancellationToken);

        return result.IsSuccess ? Ok(WorkItemResponse.From(result.Value)) : this.ToProblem(result.Error);
    }

    [HttpGet("work-items/{key}/dependencies", Name = "getWorkItemDependencies")]
    [EndpointSummary("Read the items around one item, over its dependencies in both directions")]
    [ProducesResponseType<WorkItemDependenciesResponse>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status400BadRequest, "application/problem+json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    public async Task<IActionResult> GetDependencies(
        string key,
        CancellationToken cancellationToken,
        [FromQuery, Range(1, 6)] int levels = 1)
    {
        var result = await item.GetDependenciesAsync(key, levels, cancellationToken);

        return result.IsSuccess ? Ok(WorkItemDependenciesResponse.From(result.Value)) : this.ToProblem(result.Error);
    }

    [HttpGet("work-items/{key}/history", Name = "getWorkItemHistory")]
    [EndpointSummary("Read who changed what in one item, the latest change first")]
    [ProducesResponseType<IReadOnlyList<ItemEventResponse>>(StatusCodes.Status200OK, "application/json")]
    [ProducesResponseType<ApiProblem>(StatusCodes.Status404NotFound, "application/problem+json")]
    public async Task<IActionResult> GetHistory(string key, CancellationToken cancellationToken)
    {
        var result = await item.GetHistoryAsync(key, cancellationToken);

        return result.IsSuccess
            ? Ok(result.Value.Events.Select(ItemEventResponse.From).ToList())
            : this.ToProblem(result.Error);
    }
}
