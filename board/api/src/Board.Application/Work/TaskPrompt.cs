using Board.Domain.Work;

namespace Board.Application.Work;

/// <summary>What the prompt asks an agent to do. It depends on the state of the task.</summary>
public enum TaskPromptIntent
{
    Start,
    Resume,
    Verify,
    ReviewReadiness,
    Investigate,
    ReviewEvidence,
}

/// <summary>
/// The text that hands a task to an agent. It is in Portuguese by decision of the owner, and equal to the one of
/// <c>scripts/roadmap-task-prompt.mjs</c>, without the date of the snapshot, until PB-E06-T17 removes that file.
/// </summary>
public sealed record TaskPrompt(TaskPromptIntent Intent, string Text)
{
    public static TaskPrompt Create(WorkMap map, WorkMapItem task, WorkItemRows rows)
    {
        ArgumentNullException.ThrowIfNull(map);
        ArgumentNullException.ThrowIfNull(task);
        ArgumentNullException.ThrowIfNull(rows);

        var item = rows.Item;
        var pending = map.GetOpenPrerequisites(task).Select(other => other.Key).ToList();
        var open = rows.Conditions.Where(condition => condition.State != ConditionState.Resolved).ToList();
        var intent = GetIntent(map, task, pending.Count > 0);
        var (opening, instruction) = GetTexts(intent);
        var checkpoint = $"Objetivo: {item.Objective ?? "não registrado"}\n"
            + $"Próxima ação registrada: {item.NextAction ?? "não registrada"}";
        List<string> sections =
        [
            $"{opening} {task.Key}: {task.Title}.",
            $"Tarefa no playbook (fradelli/playbook): {rows.SourcePath ?? "não registrada"}\n"
                + $"Repositório de execução: {rows.Repository ?? "não registrado"}\n"
                + $"Status no snapshot: {SnakeCase(map.GetStatus(task))}",
            "Leia as instruções dos repositórios envolvidos e os Inputs da tarefa. Confira o status, as dependências e "
                + "as condições no roadmap atual antes de agir. O snapshot pode estar desatualizado.",
            item.Branch is null ? checkpoint : $"{checkpoint}\nBranch registrada: {item.Branch}",
        ];

        if (pending.Count > 0)
        {
            sections.Add($"Dependências pendentes: {string.Join(", ", pending)}.");
        }

        AddConditions(sections, "início", open.Where(condition => condition.Stage == ConditionStage.Start));
        AddConditions(sections, "conclusão", open.Where(condition => condition.Stage == ConditionStage.Completion));
        sections.Add(instruction);
        sections.Add(
            "Registre no playbook somente as ações realizadas e os fatos verificados. Para checkpoints e bloqueios, "
            + "informe o motivo e a próxima ação. Valide o resultado e registre a conclusão apenas com evidência "
            + "suficiente. Se uma dúvida impedir uma decisão, explique o que falta e me pergunte antes de agir.");

        return new TaskPrompt(intent, string.Join("\n\n", sections));
    }

    private static void AddConditions(List<string> sections, string stage, IEnumerable<Condition> conditions)
    {
        var lines = conditions.Select(condition =>
        {
            var state = condition.State == ConditionState.Unknown ? "estado desconhecido" : "pendente";
            var owner = GetOwner(condition.Responsible) is { } name ? $" Responsável: {name}." : string.Empty;

            return $"- {condition.SourceKey ?? "condição"} ({state}): {condition.Reason} Ação: {condition.Action}{owner}";
        }).ToList();

        if (lines.Count > 0)
        {
            sections.Add($"Condições de {stage} a verificar:\n{string.Join('\n', lines)}");
        }
    }

    // The import writes "kind: name", or only the kind.
    private static string? GetOwner(string? responsible) => responsible switch
    {
        null => null,
        "maintainer" => "responsável pelo projeto",
        "agent" => "agente",
        "external" => "responsável externo",
        _ => responsible[(responsible.IndexOf(": ", StringComparison.Ordinal) is var end and >= 0 ? end + 2 : 0)..],
    };

    private static TaskPromptIntent GetIntent(WorkMap map, WorkMapItem task, bool hasPending) => map.GetStatus(task) switch
    {
        WorkItemStatus.Done or WorkItemStatus.Cancelled => TaskPromptIntent.ReviewEvidence,
        WorkItemStatus.InProgress => TaskPromptIntent.Resume,
        WorkItemStatus.Blocked => TaskPromptIntent.Investigate,
        _ when map.CanStart(task) => TaskPromptIntent.Start,
        _ when hasPending || task.OpenStartConditions > 0 => TaskPromptIntent.Verify,
        _ => TaskPromptIntent.ReviewReadiness,
    };

    private static (string Opening, string Instruction) GetTexts(TaskPromptIntent intent) => intent switch
    {
        TaskPromptIntent.Start => (
            "Vamos iniciar a tarefa",
            "Se a tarefa estiver apta, registre o início conforme as regras do playbook e implemente o escopo e os "
            + "critérios de aceitação."),
        TaskPromptIntent.Resume => (
            "Vamos retomar a tarefa",
            "Confirme o checkpoint e a branch registrados antes de continuar pelo próximo passo."),
        TaskPromptIntent.Verify => (
            "Vamos verificar os pré-requisitos da tarefa",
            "Confira os requisitos pendentes e registre o que foi verificado com evidência. Aguarde a tarefa estar apta "
            + "antes de iniciar. Copiar este prompt não resolve nenhuma condição."),
        TaskPromptIntent.ReviewReadiness => (
            "Vamos revisar se a tarefa está pronta",
            "Confira se a tarefa pode passar para READY conforme as regras do playbook. Aguarde a autorização de início "
            + "antes de implementar."),
        TaskPromptIntent.Investigate => (
            "Vamos investigar o bloqueio da tarefa",
            "Confirme o motivo e a próxima ação. Se a causa não estiver registrada, investigue e registre o que "
            + "encontrar. Só retome após confirmar a resolução e a elegibilidade."),
        TaskPromptIntent.ReviewEvidence => (
            "Vamos revisar as evidências da tarefa",
            "Leia o resultado e as evidências. Mantenha a tarefa encerrada durante esta revisão."),
        _ => throw new ArgumentOutOfRangeException(nameof(intent), intent, "Unknown intent."),
    };

    private static string SnakeCase(WorkItemStatus status) =>
        status == WorkItemStatus.InProgress ? "IN_PROGRESS" : status.ToString().ToUpperInvariant();
}
