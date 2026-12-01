const required = ["id", "taskId", "kind", "stage", "state", "reason", "action"];
const optional = ["owner", "evidence", "updatedAt", "externalText"];
const kinds = ["decision", "review", "manual_validation", "external"];
const stages = ["start", "completion"];
const states = ["pending", "resolved", "unknown"];

const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const onlyKeys = (value, keys) => Object.keys(value).every((key) => keys.includes(key));

function validTimestamp(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const midnight = new Date(match[1] + "T00:00:00Z");
  return Number.isFinite(midnight.getTime()) && midnight.toISOString().startsWith(match[1])
    && Number(value.slice(11, 13)) < 24;
}

function validReference(value) {
  if (!nonempty(value) || /[\x00-\x1f\\]/.test(value) || value.trim() !== value) return false;
  if (/^https?:\/\//i.test(value)) return Boolean(URL.parse(value)?.hostname);
  const path = value.split("#")[0];
  return path.length > 0 && !path.includes(":")
    && path.split("/").every((part) => part && part !== "." && part !== "..");
}

export function parseOperations(source, tasks) {
  const document = JSON.parse(source);
  if (!record(document) || !onlyKeys(document, ["schemaVersion", "conditions"])
      || document.schemaVersion !== 1 || !Array.isArray(document.conditions)) {
    throw new Error("expected schemaVersion 1 and a conditions array");
  }

  const byId = new Map(tasks.map((task) => [task.id, task]));
  const ids = new Set();
  const mappedByTask = new Map();
  return document.conditions.map((entry, index) => {
    const fail = (message) => { throw new Error(`conditions[${index}]: ${message}`); };
    if (!record(entry) || !onlyKeys(entry, [...required, ...optional]) || !required.every((key) => nonempty(entry[key]))) {
      fail("expected a condition with the required fields and no unsupported fields");
    }
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(entry.id) || ids.has(entry.id)) fail("invalid or duplicate condition id");
    ids.add(entry.id);
    const task = byId.get(entry.taskId);
    if (!task) fail(`unknown task in this project: ${entry.taskId}`);
    if (!kinds.includes(entry.kind) || !stages.includes(entry.stage) || !states.includes(entry.state)) {
      fail("invalid kind, stage, or state");
    }
    if (entry.owner !== undefined && (!record(entry.owner) || !onlyKeys(entry.owner, ["kind", "label"])
        || !["maintainer", "agent", "external"].includes(entry.owner.kind)
        || (entry.owner.label !== undefined && !nonempty(entry.owner.label)))) fail("invalid owner");
    if (entry.updatedAt !== undefined && !validTimestamp(entry.updatedAt)) fail("invalid updatedAt timestamp");
    if (entry.evidence !== undefined && (!Array.isArray(entry.evidence) || !entry.evidence.every(validReference))) {
      fail("evidence must contain repository-relative or HTTP(S) references");
    }
    if (entry.state === "resolved" && !entry.evidence?.length) fail("resolved conditions require evidence");

    if (entry.externalText !== undefined) {
      const mapped = mappedByTask.get(entry.taskId) ?? new Set();
      if (!nonempty(entry.externalText) || !task.external.includes(entry.externalText) || mapped.has(entry.externalText)) {
        fail("externalText must map exactly once to a legacy external entry on this task");
      }
      mapped.add(entry.externalText);
      mappedByTask.set(entry.taskId, mapped);
    }
    return entry;
  });
}

export function attachOperations(tasks, conditions) {
  const byTask = new Map();
  for (const condition of conditions) {
    if (!byTask.has(condition.taskId)) byTask.set(condition.taskId, []);
    byTask.get(condition.taskId).push(condition);
  }

  for (const task of tasks) {
    const structured = byTask.get(task.id) ?? [];
    const mapped = new Set(structured.map((condition) => condition.externalText));
    const legacy = [...new Set(task.external)].filter((text) => !mapped.has(text)).map((text) => ({
      id: `legacy:${text}`,
      taskId: task.id,
      kind: "external",
      stage: "start",
      state: "unknown",
      reason: text,
      action: "Verify the external condition.",
      externalText: text,
    }));
    task.conditions = [...structured, ...legacy];
  }
}
