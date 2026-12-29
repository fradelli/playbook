using Board.Application.Roadmap;
using Board.Domain.Work;
using Board.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Board.Infrastructure.Roadmap;

/// <summary>Makes the rows equal to the file. A row that is already equal does not change.</summary>
internal sealed class RoadmapWriter
{
    private readonly BoardDbContext _context;
    private readonly DateTimeOffset _now;
    private readonly Dictionary<string, Project> _projects;
    private readonly Dictionary<(Guid ProjectId, int Position), Phase> _phases;
    private readonly Dictionary<(Guid ProjectId, string FullName), Repository> _repositories;
    private readonly Dictionary<string, WorkItem> _items;
    private readonly Dictionary<Guid, ItemSource> _sources;
    private readonly ILookup<Guid, ChecklistItem> _checklists;
    private readonly ILookup<Guid, ItemLink> _links;
    private readonly ILookup<Guid, Condition> _conditions;
    private int _orderedIds;

    private RoadmapWriter(
        BoardDbContext context,
        DateTimeOffset now,
        Dictionary<string, Project> projects,
        Dictionary<(Guid ProjectId, int Position), Phase> phases,
        Dictionary<(Guid ProjectId, string FullName), Repository> repositories,
        Dictionary<string, WorkItem> items,
        Dictionary<Guid, ItemSource> sources,
        ILookup<Guid, ChecklistItem> checklists,
        ILookup<Guid, ItemLink> links,
        ILookup<Guid, Condition> conditions)
    {
        _context = context;
        _now = now;
        _projects = projects;
        _phases = phases;
        _repositories = repositories;
        _items = items;
        _sources = sources;
        _checklists = checklists;
        _links = links;
        _conditions = conditions;
    }

    public List<string> Created { get; } = [];

    public List<string> Changed { get; } = [];

    public List<string> Archived { get; } = [];

    public static async Task<RoadmapWriter> LoadAsync(
        BoardDbContext context,
        DateTimeOffset now,
        CancellationToken cancellationToken) =>
        new(
            context,
            now,
            await context.Set<Project>().ToDictionaryAsync(project => project.Slug, cancellationToken),
            await context.Set<Phase>()
                .ToDictionaryAsync(phase => (phase.ProjectId, phase.Position), cancellationToken),
            await context.Set<Repository>()
                .ToDictionaryAsync(repository => (repository.ProjectId, repository.FullName), cancellationToken),
            await context.Set<WorkItem>().ToDictionaryAsync(item => item.Key, cancellationToken),
            await context.Set<ItemSource>().ToDictionaryAsync(source => source.WorkItemId, cancellationToken),
            (await context.Set<ChecklistItem>().ToListAsync(cancellationToken)).ToLookup(entry => entry.WorkItemId),
            (await context.Set<ItemLink>().ToListAsync(cancellationToken)).ToLookup(link => link.FromId),
            (await context.Set<Condition>().ToListAsync(cancellationToken))
                .ToLookup(condition => condition.WorkItemId));

    public void Write(RoadmapFile file)
    {
        foreach (var project in file.Projects)
        {
            WriteProject(project);
        }

        foreach (var epic in file.Epics)
        {
            WriteEpic(epic, file.Commit);
        }

        foreach (var task in file.Tasks)
        {
            WriteTask(task, file.Commit);
        }

        RemovePhases(file);

        // A dependency can point to any task, so the links come after all of them.
        var tasksWithNewLinks = file.Tasks.Where(task => WriteLinks(task) && !Created.Contains(task.Id));
        Changed.AddRange(tasksWithNewLinks.Select(task => task.Id).Except(Changed).ToList());

        foreach (var key in Changed)
        {
            _items[key].MarkChanged(_now);
        }

        ArchiveOthers([.. file.Epics.Select(epic => epic.Id), .. file.Tasks.Select(task => task.Id)]);
    }

    private void WriteProject(RoadmapProject source)
    {
        if (_projects.TryGetValue(source.Slug, out var project))
        {
            project.Rename(source.Name);
        }
        else
        {
            project = new Project(Guid.CreateVersion7(), source.Slug, source.Prefix, source.Name);
            _projects.Add(source.Slug, project);
            _context.Add(project);
        }

        foreach (var (index, (name, milestone)) in source.Phases.Index())
        {
            var key = (project.Id, Position: index + 1);

            if (_phases.TryGetValue(key, out var phase))
            {
                phase.Change(name, milestone);
            }
            else
            {
                phase = new Phase(Guid.CreateVersion7(), project.Id, key.Position, name, milestone);
                _phases.Add(key, phase);
                _context.Add(phase);
            }
        }
    }

    /// <summary>An epic that the file does not have can still be in a phase that the file no longer has.</summary>
    private void RemovePhases(RoadmapFile file)
    {
        var amounts = file.Projects.ToDictionary(project => _projects[project.Slug].Id, project => project.Phases.Count);
        var removed = _phases.Values
            .Where(phase => amounts.TryGetValue(phase.ProjectId, out var amount) && phase.Position > amount)
            .ToDictionary(phase => phase.Id);

        foreach (var item in _items.Values.Where(item => item.PhaseId is { } id && removed.ContainsKey(id)))
        {
            item.LeavePhase();
            item.MarkChanged(_now);
        }

        _context.RemoveRange(removed.Values);
    }

    private void WriteEpic(RoadmapEpic epic, string commit)
    {
        var text = ItemText.Split(WorkItemType.Epic, epic.Markdown);
        var content = new WorkItemContent
        {
            Title = epic.Title,
            Area = epic.Area,
            PhaseId = epic.Phase is { } phase ? _phases[(_projects[epic.Project].Id, phase)].Id : null,
            Position = RoadmapId.GetPosition(epic.Id),
            Objective = text.Objective,
            Description = text.Description,
            Result = epic.Result,
        };

        WriteItem(epic.Id, epic.Project, WorkItemType.Epic, content, text.Checklist, [], epic.Path, commit, epic.Source);
    }

    private void WriteTask(RoadmapTask task, string commit)
    {
        var text = ItemText.Split(WorkItemType.Task, task.Markdown);
        var content = new WorkItemContent
        {
            Title = task.Title,
            ParentId = _items[task.Epic].Id,
            RepositoryId = task.Repository is null ? null : GetRepository(_projects[task.Project].Id, task.Repository),
            Status = task.Status,
            Priority = task.Priority,
            Position = RoadmapId.GetPosition(task.Id),
            Objective = text.Objective,
            Description = text.Description,
            Result = text.Result,
            Branch = task.Branch,
            NextAction = task.NextAction,
        };

        WriteItem(
            task.Id,
            task.Project,
            WorkItemType.Task,
            content,
            text.Checklist,
            task.Conditions,
            task.Path,
            commit,
            task.Source);
    }

    private void WriteItem(
        string key,
        string project,
        WorkItemType type,
        WorkItemContent content,
        IReadOnlyList<ChecklistEntry> checklist,
        IReadOnlyList<RoadmapCondition> conditions,
        string path,
        string commit,
        string markdown)
    {
        var isNew = !_items.TryGetValue(key, out var item);
        var isChanged = false;

        if (item is null)
        {
            item = new WorkItem(Guid.CreateVersion7(), key, _projects[project].Id, type, content, _now);
            _items.Add(key, item);
            _context.Add(item);
        }
        else
        {
            isChanged = item.Change(content) || item.ArchivedAt is not null;
            item.Restore();
        }

        isChanged |= WriteChecklist(item.Id, checklist);
        isChanged |= WriteConditions(item.Id, conditions);

        if (_sources.TryGetValue(item.Id, out var source))
        {
            source.Change(path, commit, markdown);
        }
        else
        {
            _context.Add(new ItemSource(item.Id, path, commit, markdown));
        }

        if (isNew)
        {
            Created.Add(key);
        }
        else if (isChanged)
        {
            Changed.Add(key);
        }
    }

    private Guid GetRepository(Guid projectId, string fullName)
    {
        if (!_repositories.TryGetValue((projectId, fullName), out var repository))
        {
            repository = new Repository(Guid.CreateVersion7(), projectId, fullName);
            _repositories.Add((projectId, fullName), repository);
            _context.Add(repository);
        }

        return repository.Id;
    }

    private bool WriteChecklist(Guid itemId, IReadOnlyList<ChecklistEntry> entries)
    {
        var existing = _checklists[itemId].ToDictionary(entry => (entry.Kind, entry.Position));
        var isChanged = false;

        foreach (var kind in Enum.GetValues<ChecklistKind>())
        {
            foreach (var (position, entry) in entries.Where(entry => entry.Kind == kind).Index())
            {
                if (existing.Remove((kind, position), out var row))
                {
                    isChanged |= row.Change(entry.Text, entry.IsChecked);
                }
                else
                {
                    _context.Add(new ChecklistItem(
                        Guid.CreateVersion7(),
                        itemId,
                        kind,
                        position,
                        entry.Text,
                        entry.IsChecked));
                    isChanged = true;
                }
            }
        }

        _context.RemoveRange(existing.Values);

        return isChanged || existing.Count > 0;
    }

    private bool WriteConditions(Guid itemId, IReadOnlyList<RoadmapCondition> conditions)
    {
        // One created in the board has no source key, and stays.
        var existing = _conditions[itemId]
            .Where(condition => condition.SourceKey is not null)
            .ToDictionary(condition => condition.SourceKey!);
        var isChanged = false;

        foreach (var condition in conditions)
        {
            if (existing.Remove(condition.Id, out var row))
            {
                isChanged |= row.Change(condition.GetContent(), condition.Evidence);
            }
            else
            {
                _context.Add(new Condition(
                    CreateOrderedId(),
                    itemId,
                    condition.Id,
                    condition.GetContent(),
                    condition.Evidence));
                isChanged = true;
            }
        }

        _context.RemoveRange(existing.Values);

        return isChanged || existing.Count > 0;
    }

    /// <summary>
    /// Links and conditions are read by ID, so the IDs keep the order of the roadmap. Two IDs of the same millisecond
    /// have no order, so each one receives its own.
    /// </summary>
    private Guid CreateOrderedId() => Guid.CreateVersion7(_now.AddMilliseconds(_orderedIds++));

    private bool WriteLinks(RoadmapTask task)
    {
        var itemId = _items[task.Id].Id;
        var existing = _links[itemId].Where(link => link.Kind == LinkKind.DependsOn).ToDictionary(link => link.ToId);
        var isChanged = false;

        foreach (var toId in task.DependsOn.Distinct().Select(key => _items[key].Id))
        {
            if (!existing.Remove(toId))
            {
                _context.Add(new ItemLink(CreateOrderedId(), itemId, toId, LinkKind.DependsOn));
                isChanged = true;
            }
        }

        _context.RemoveRange(existing.Values);

        return isChanged || existing.Count > 0;
    }

    /// <summary>An item without a source was created in the board, so the file says nothing about it.</summary>
    private void ArchiveOthers(HashSet<string> keys)
    {
        foreach (var item in _items.Values.Where(item => !keys.Contains(item.Key)
            && item.ArchivedAt is null
            && _sources.ContainsKey(item.Id)))
        {
            item.Archive(_now);
            item.MarkChanged(_now);
            Archived.Add(item.Key);
        }

        Archived.Sort(StringComparer.Ordinal);
    }
}
