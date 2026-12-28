using System.ComponentModel.DataAnnotations;
using Board.Api.Access;
using Board.Api.Contracts;
using Board.Api.Errors;
using Board.Application.Work;
using Board.Domain.Work;
using Microsoft.AspNetCore.Mvc;

namespace Board.Api.Controllers;

[ApiController]
[ProducesResponseType<ApiProblem>(StatusCodes.Status401Unauthorized, "application/problem+json")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
[Route("api")]
[Tags("Work")]
public sealed class WorkController(ReadWorkItem item) : ControllerBase
{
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
        [FromQuery] string? project,
        [FromQuery] WorkItemType? type,
        [FromQuery] WorkItemStatus? status,
        [FromQuery] WorkItemPriority? priority,
        [FromQuery] AssigneeFilter? assignee,
        [FromQuery] WorkReadiness? readiness,
        [FromQuery, MaxLength(200)] string? text,
        CancellationToken cancellationToken,
        [FromQuery, Range(0, 5000)] int finishedLimit = 50)
    {
        var query = new WorkQuery
        {
            Project = project,
            Type = type,
            Status = status,
            Priority = priority,
            AssigneeId = assignee == AssigneeFilter.Me ? HttpContext.GetCurrentSession().Account.Id : null,
            IsUnassigned = assignee == AssigneeFilter.Nobody,
            Readiness = readiness,
            Text = text,
            FinishedLimit = finishedLimit,
        };

        return Ok(WorkListResponse.From(await workItems.ListAsync(query, cancellationToken)));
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
}
