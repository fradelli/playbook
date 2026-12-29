namespace Board.Application.Roadmap;

/// <summary>Finds what makes a file impossible to import. The data that only breaks a rule is imported.</summary>
public static class RoadmapFileCheck
{
    private const int SupportedVersion = 2;

    public static IReadOnlyList<string> FindErrors(RoadmapFile file)
    {
        ArgumentNullException.ThrowIfNull(file);

        if (file.SchemaVersion != SupportedVersion)
        {
            return [$"The file has the schema version {file.SchemaVersion}, and this version reads {SupportedVersion}."];
        }

        var projects = file.Projects.ToDictionary(project => project.Slug, project => project.Phases.Count);
        var epics = file.Epics.DistinctBy(epic => epic.Id).ToDictionary(epic => epic.Id);
        var tasks = file.Tasks.Select(task => task.Id).ToHashSet();
        var errors = new List<string>();

        errors.AddRange(file.Epics.Select(epic => epic.Id)
            .Concat(file.Tasks.Select(task => task.Id))
            .CountBy(id => id)
            .Where(count => count.Value > 1)
            .Select(count => $"{count.Key} appears {count.Value} times."));
        errors.AddRange(file.Epics.Select(epic => epic.Id)
            .Concat(file.Tasks.Select(task => task.Id))
            .Where(id => !RoadmapId.IsValid(id))
            .Select(id => $"{id} is not an ID of the roadmap."));
        errors.AddRange(file.Epics
            .Where(epic => !projects.ContainsKey(epic.Project))
            .Select(epic => $"{epic.Id} belongs to an unknown project: {epic.Project}."));
        errors.AddRange(file.Epics
            .Where(epic => epic.Phase is { } phase && (phase < 1 || phase > projects.GetValueOrDefault(epic.Project)))
            .Select(epic => $"{epic.Id} is in the phase {epic.Phase}, which its project does not have."));
        errors.AddRange(file.Epics
            .Where(epic => epic is { Area: not null, Phase: null })
            .Select(epic => $"{epic.Id} has an area and no phase."));

        foreach (var task in file.Tasks)
        {
            if (!epics.TryGetValue(task.Epic, out var epic) || epic.Project != task.Project)
            {
                errors.Add($"{task.Id} has no epic {task.Epic} in the project {task.Project}.");
            }

            errors.AddRange(task.DependsOn
                .Where(id => id == task.Id || !tasks.Contains(id))
                .Select(id => $"{task.Id} depends on {id}, which is itself or does not exist."));
        }

        return errors;
    }
}
