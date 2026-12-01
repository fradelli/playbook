const intents = {
  start: ["Vamos iniciar a tarefa", "Se a tarefa estiver apta, registre o início conforme as regras do playbook e implemente o escopo e os critérios de aceitação."],
  resume: ["Vamos retomar a tarefa", "Confirme o checkpoint e a branch registrados antes de continuar pelo próximo passo."],
  verify: ["Vamos verificar os pré-requisitos da tarefa", "Confira os requisitos pendentes e registre o que foi verificado com evidência. Aguarde a tarefa estar apta antes de iniciar. Copiar este prompt não resolve nenhuma condição."],
  review_readiness: ["Vamos revisar se a tarefa está pronta", "Confira se a tarefa pode passar para READY conforme as regras do playbook. Aguarde a autorização de início antes de implementar."],
  investigate: ["Vamos investigar o bloqueio da tarefa", "Confirme o motivo e a próxima ação. Se a causa não estiver registrada, investigue e registre o que encontrar. Só retome após confirmar a resolução e a elegibilidade."],
  review_evidence: ["Vamos revisar as evidências da tarefa", "Leia o resultado e as evidências. Mantenha a tarefa encerrada durante esta revisão."],
};

export function buildTaskPrompt(task, { checkpoint, generatedAt } = {}) {
  const startBlockers = task.startConditions.filter(({ state }) => state !== "resolved");
  const completionBlockers = task.completionConditions.filter(({ state }) => state !== "resolved");
  const intent = selectIntent(task, startBlockers);
  const [opening, instruction] = intents[intent];
  const sections = [
    `${opening} ${task.id}: ${task.title}.`,
    [
      `Tarefa no playbook (fradelli/playbook): ${task.path}`,
      `Repositório de execução: ${task.repository ?? "não registrado"}`,
      `Status no snapshot: ${task.status}`,
      generatedAt && `Snapshot gerado em: ${generatedAt}`,
    ].filter(Boolean).join("\n"),
    "Leia as instruções dos repositórios envolvidos e os Inputs da tarefa. Confira o status, as dependências e as condições no roadmap atual antes de agir. O snapshot pode estar desatualizado.",
    [
      `Objetivo: ${task.objective ?? "não registrado"}`,
      `Próxima ação registrada: ${checkpoint?.nextAction ?? "não registrada"}`,
      checkpoint?.branch && `Branch registrada: ${checkpoint.branch}`,
    ].filter(Boolean).join("\n"),
  ];

  if (task.pending.length) sections.push(`Dependências pendentes: ${task.pending.join(", ")}.`);
  for (const [label, conditions] of [["início", startBlockers], ["conclusão", completionBlockers]]) {
    if (!conditions.length) continue;
    sections.push([
      `Condições de ${label} a verificar:`,
      ...conditions.map((condition) => {
        const owner = condition.owner?.label ?? (
          { maintainer: "responsável pelo projeto", agent: "agente", external: "responsável externo" }
        )[condition.owner?.kind];
        const state = condition.state === "unknown" ? "estado desconhecido" : "pendente";
        return `- ${condition.id} (${state}): ${condition.reason} Ação: ${condition.action}${owner ? ` Responsável: ${owner}.` : ""}`;
      }),
    ].join("\n"));
  }

  sections.push(
    instruction,
    "Registre no playbook somente as ações realizadas e os fatos verificados. Para checkpoints e bloqueios, informe o motivo e a próxima ação. Valide o resultado e registre a conclusão apenas com evidência suficiente. Se uma dúvida impedir uma decisão, explique o que falta e me pergunte antes de agir.",
  );
  return { intent, text: sections.join("\n\n") };
}

function selectIntent(task, startBlockers) {
  if (task.status === "DONE" || task.status === "CANCELLED") return "review_evidence";
  if (task.status === "IN_PROGRESS") return "resume";
  if (task.status === "BLOCKED") return "investigate";
  if (task.canStart) return "start";
  if (startBlockers.length || task.pending.length) return "verify";
  return "review_readiness";
}
