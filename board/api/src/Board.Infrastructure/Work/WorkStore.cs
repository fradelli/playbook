using Board.Application.Work;
using Board.Domain.Access;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Work;

internal sealed class WorkStore(BoardDbContext context) : IWorkStore
{
    public async Task<IReadOnlyList<Project>> ListProjectsAsync(CancellationToken cancellationToken) =>
        await context.Set<Project>().AsNoTracking()
            .Where(project => project.ArchivedAt == null)
            .OrderBy(project => project.Name)
            .ToListAsync(cancellationToken);

    public async Task<IReadOnlyList<Phase>?> ListPhasesAsync(string project, CancellationToken cancellationToken)
    {
        var id = await context.Set<Project>().AsNoTracking()
            .Where(row => row.Slug == project && row.ArchivedAt == null)
            .Select(row => (Guid?)row.Id)
            .SingleOrDefaultAsync(cancellationToken);

        return id is null
            ? null
            : await context.Set<Phase>().AsNoTracking()
                .Where(phase => phase.ProjectId == id)
                .OrderBy(phase => phase.Position)
                .ToListAsync(cancellationToken);
    }

    public async Task<WorkMap> LoadMapAsync(CancellationToken cancellationToken)
    {
        // The links are read first. An item is never deleted, so each end of a link is among the items read later.
        var dependencies = await context.Set<ItemLink>().AsNoTracking()
            .Where(link => link.Kind == LinkKind.DependsOn)
            .OrderBy(link => link.Id)
            .Select(link => new Dependency(link.FromId, link.ToId))
            .ToListAsync(cancellationToken);
        var conditions = (await context.Set<Condition>().AsNoTracking()
                .Where(condition => condition.State != ConditionState.Resolved)
                .Select(condition => new { condition.WorkItemId, condition.Stage })
                .ToListAsync(cancellationToken))
            .ToLookup(condition => condition.WorkItemId, condition => condition.Stage);
        var rows = await (
            from item in context.Set<WorkItem>().AsNoTracking()
            join project in context.Set<Project>() on item.ProjectId equals project.Id
            join account in context.Set<Account>() on item.AssigneeId equals account.Id into assignees
            from assignee in assignees.DefaultIfEmpty()
            join phaseRow in context.Set<Phase>() on item.PhaseId equals phaseRow.Id into phases
            from phase in phases.DefaultIfEmpty()
            select new
            {
                item.Id,
                item.Key,
                item.Type,
                Project = project.Slug,
                item.Title,
                item.Status,
                item.Priority,
                item.Position,
                item.ParentId,
                item.Area,
                Phase = phase == null ? null : (int?)phase.Position,
                item.AssigneeId,
                AssigneeName = assignee == null ? null : assignee.DisplayName,
                AssigneeUsername = assignee == null ? null : assignee.Username,
                item.Version,
                item.FinishedAt,
                item.ArchivedAt,
                item.Branch,
                item.NextAction,
            }).ToListAsync(cancellationToken);

        return new WorkMap(
            [
                .. rows.Select(row => new WorkMapItem
                {
                    Id = row.Id,
                    Key = row.Key,
                    Type = row.Type,
                    Project = row.Project,
                    Title = row.Title,
                    Status = row.Status,
                    Priority = row.Priority,
                    Position = row.Position,
                    ParentId = row.ParentId,
                    Area = row.Area,
                    Phase = row.Phase,
                    AssigneeId = row.AssigneeId,
                    AssigneeName = row.AssigneeName,
                    AssigneeUsername = row.AssigneeUsername,
                    Version = row.Version,
                    FinishedAt = row.FinishedAt,
                    IsArchived = row.ArchivedAt is not null,
                    Branch = row.Branch,
                    NextAction = row.NextAction,
                    OpenStartConditions = conditions[row.Id].Count(stage => stage == ConditionStage.Start),
                    OpenCompletionConditions = conditions[row.Id].Count(stage => stage == ConditionStage.Completion),
                }),
            ],
            dependencies);
    }

    public async Task<ILookup<Guid, Condition>> LoadOpenConditionsAsync(CancellationToken cancellationToken) =>
        (await context.Set<Condition>().AsNoTracking()
            .Where(condition => condition.State != ConditionState.Resolved)
            .OrderBy(condition => condition.Id)
            .ToListAsync(cancellationToken))
        .ToLookup(condition => condition.WorkItemId);

    public async Task<IReadOnlyList<ItemEventEntry>> ListEventsAsync(Guid id, CancellationToken cancellationToken) =>
        await (
            from entry in context.Set<ItemEvent>().AsNoTracking()
            join account in context.Set<Account>() on entry.ActorId equals account.Id
            where entry.WorkItemId == id
            orderby entry.CreatedAt descending, entry.Id descending
            select new ItemEventEntry(entry, account.DisplayName)).ToListAsync(cancellationToken);

    public async Task<WorkItemRows> GetAsync(Guid id, CancellationToken cancellationToken)
    {
        var item = await context.Set<WorkItem>().AsNoTracking().SingleAsync(item => item.Id == id, cancellationToken);

        return new WorkItemRows(
            item,
            await context.Set<Repository>().AsNoTracking()
                .Where(repository => repository.Id == item.RepositoryId)
                .Select(repository => repository.FullName)
                .SingleOrDefaultAsync(cancellationToken),
            await context.Set<ItemSource>().AsNoTracking()
                .Where(source => source.WorkItemId == id)
                .Select(source => source.Path)
                .SingleOrDefaultAsync(cancellationToken),
            await context.Set<ChecklistItem>().AsNoTracking()
                .Where(entry => entry.WorkItemId == id)
                .OrderBy(entry => entry.Position)
                .ToListAsync(cancellationToken),
            await context.Set<Condition>().AsNoTracking()
                .Where(condition => condition.WorkItemId == id)
                .OrderBy(condition => condition.Id)
                .ToListAsync(cancellationToken));
    }
}
