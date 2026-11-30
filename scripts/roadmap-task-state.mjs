export const priorityOrder = ["P0", "P1", "P2", "P3"];
const finalStatuses = new Set(["DONE", "CANCELLED"]);
const numericIdOrder = new Intl.Collator("en", { numeric: true });

export const isDependencySatisfied = (status) => status === "DONE";

export function byPriority(a, b) {
  const rank = (task) => {
    const index = priorityOrder.indexOf(task.priority);
    return index === -1 ? priorityOrder.length : index;
  };
  return rank(a) - rank(b)
    || Number(Boolean(b.canStart)) - Number(Boolean(a.canStart))
    || (b.canStart && a.canStart ? b.openDependentCount - a.openDependentCount : 0)
    || numericIdOrder.compare(a.id, b.id);
}

export function computeTaskState(tasks) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const pendingById = new Map();
  const dependentsById = new Map();
  const waves = new Map();

  for (const task of tasks) {
    const dependencies = [...new Set(task.dependsOn)];
    pendingById.set(task.id, dependencies.filter((id) => !isDependencySatisfied(byId.get(id)?.status)));
    for (const id of dependencies) {
      if (!dependentsById.has(id)) dependentsById.set(id, []);
      dependentsById.get(id).push(task);
    }
  }

  function waveOf(id, trail = new Set()) {
    if (waves.has(id)) return waves.get(id);
    const task = byId.get(id);
    if (isDependencySatisfied(task?.status)) return 0;
    if (!task || task.status === "CANCELLED" || trail.has(id)) return 1;
    trail.add(id);
    const wave = 1 + Math.max(0, ...pendingById.get(id).map((dependency) => waveOf(dependency, trail)));
    trail.delete(id);
    waves.set(id, wave);
    return wave;
  }

  return tasks.map((task) => {
    const pending = pendingById.get(task.id);
    const final = finalStatuses.has(task.status);
    const dependents = dependentsById.get(task.id) ?? [];
    const openDependents = dependents.filter((other) => !finalStatuses.has(other.status));
    const conditions = task.conditions ?? [];
    const startConditions = conditions.filter((condition) => condition.stage === "start");
    const completionConditions = conditions.filter((condition) => condition.stage === "completion");
    const startConditionsMet = startConditions.every((condition) => condition.state === "resolved");
    const completionConditionsMet = completionConditions.every((condition) => condition.state === "resolved");
    return {
      ...task,
      canStart: task.status === "READY" && pending.length === 0 && startConditionsMet,
      startConditions,
      completionConditions,
      startConditionsMet,
      completionConditionsMet,
      crossProjectPending: pending.filter((id) => id.slice(0, 3) !== task.id.slice(0, 3)),
      pending,
      unblocks: dependents.map((other) => other.id),
      openDependentCount: openDependents.length,
      dependencyReleaseCount: openDependents.filter((other) => {
        const unmet = pendingById.get(other.id);
        return unmet.length === 1 && unmet[0] === task.id;
      }).length,
      waiting: !final && task.status !== "IN_PROGRESS" && (pending.length > 0 || !startConditionsMet || !completionConditionsMet),
      wave: final ? "done" : String(waveOf(task.id)),
    };
  });
}
