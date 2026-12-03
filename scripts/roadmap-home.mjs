// Membership of the four home sections of the roadmap viewer, with the reason of each section.
// Contract: docs/decisions/roadmap-visual-map.md, section 2. Pure: it reads a task after
// computeTaskState and attachOperations, and the ACTIVE checkpoint of that task. No I/O.
const finalStatuses = new Set(["DONE", "CANCELLED"]);
const attentionKinds = new Set(["decision", "review", "manual_validation"]);

const unresolved = (task) =>
  [...task.startConditions, ...task.completionConditions].filter((condition) => condition.state !== "resolved");

// Each section is null when the task is not a member, or an object that explains why it is.
// Sections overlap: an active task with a pending maintainer review is in progress and needs attention.
export function homeSections(task, checkpoint = null) {
  if (finalStatuses.has(task.status)) return { attention: null, inProgress: null, next: null, waiting: null };
  const open = unresolved(task);
  // A missing owner never means the maintainer.
  const forMaintainer = open.filter((condition) => attentionKinds.has(condition.kind) && condition.owner?.kind === "maintainer");
  const blockedWithoutCause = task.status === "BLOCKED" && !task.pending.length && !open.length;

  return {
    attention: forMaintainer.length ? { conditions: forMaintainer.map((condition) => condition.id) } : null,
    inProgress:
      task.status === "IN_PROGRESS"
        ? { branch: checkpoint?.branch ?? null, nextAction: checkpoint?.nextAction ?? null }
        : null,
    // canStart already means READY, every task dependency DONE, and every start condition resolved.
    next: task.canStart
      ? { openDependentCount: task.openDependentCount, dependencyReleaseCount: task.dependencyReleaseCount }
      : null,
    waiting:
      task.pending.length || open.length || task.status === "BLOCKED"
        ? { pending: [...task.pending], conditions: open.map((condition) => condition.id), unknownCause: blockedWithoutCause }
        : null,
  };
}

// The checkboxes of the "Acceptance criteria" section: null when the section is missing, so that an
// absent section differs from a section with no checkbox.
export function acceptanceCriteria(markdown) {
  const section = markdown.replace(/\r/g, "").split(/^## Acceptance criteria[ \t]*$/m)[1];
  if (section === undefined) return null;
  return section
    .split(/^## /m)[0]
    .split("\n")
    .map((line) => line.match(/^\s*[-*] \[([ xX])\] (.+)$/))
    .filter((match) => match !== null)
    .map((match) => ({ checked: match[1] !== " ", text: match[2].trim() }));
}
