// Finds the delivery stage of one task, as docs/agents/delivery-pipeline.md "Resuming a delivery" defines it.
// Reads the roadmap of this playbook, Git in the task repository, the .delivery/<ID>/ artifacts of the task
// worktree, and the pull request through `gh` when it is installed and signed in. Writes nothing.
// Usage: node scripts/delivery-state.mjs <task ID> [--repo <repository root>] [--offline]
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { parseActive, parseStatusIndex } from "./build-roadmap-view.mjs";
import { PROJECT_PREFIXES, parseFrontmatter } from "./roadmap-check.mjs";
import { readCatalog } from "./skill-check.mjs";

const PLAYBOOK_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTRACT = "docs/agents/delivery-pipeline.md";
const MAP = "docs/agents/repository-map.json";
const TASK_ID = /^[A-Z]{2}-E\d{2}-T\d{2}$/;

export const ARTIFACTS = {
  baseline: "baseline.md",
  changePlan: "change-plan.md",
  evidence: "evidence.md",
  findings: "findings.md",
};

// The stages between Plan the change and Propose, per change class.
export const CLASS_STAGES = {
  feature: ["implement-change", "write-tests", "write-documentation", "write-changelog", "verify-change"],
  fix: ["write-tests", "implement-change", "write-documentation", "write-changelog", "verify-change"],
  refactor: ["implement-change", "write-tests", "write-documentation", "write-changelog", "verify-change"],
  tooling: ["implement-change", "write-tests", "write-documentation", "write-changelog", "verify-change"],
  documentation: ["write-documentation", "verify-change"],
};

// Frontmatter lists are written as "[A, B]".
const listOf = (value) => (value?.match(/^\[(.*)\]$/s)?.[1] ?? "").split(",").map((item) => item.trim()).filter(Boolean);
const read = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");

function run(command, args, cwd) {
  try {
    return execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

const git = (cwd, ...args) => run("git", args, cwd);

// An artifact describes the commit on its "Commit:" line; a short hash of at least seven characters matches.
export function sameCommit(recorded, head) {
  if (!recorded || !head || recorded.length < 7) return false;
  return head.startsWith(recorded) || recorded.startsWith(head);
}

// Header lines of an artifact: "Commit: <hash>", "Class: <class>", "Blocking: <count>".
export function parseArtifact(text) {
  const field = (name) => text.match(new RegExp(`^${name}:\\s*(\\S+)`, "mi"))?.[1] ?? null;
  const blocking = field("Blocking");
  return { commit: field("Commit"), class: field("Class")?.toLowerCase() ?? null, blocking: blocking === null ? null : Number(blocking) };
}

export function readArtifacts(folder, head) {
  return Object.fromEntries(
    Object.entries(ARTIFACTS).map(([key, name]) => {
      const path = folder && join(folder, name);
      if (!path || !existsSync(path)) return [key, { exists: false }];
      const fields = parseArtifact(read(path));
      return [key, { exists: true, ...fields, current: sameCommit(fields.commit, head) }];
    }),
  );
}

export function findTask(playbook, id) {
  const project = Object.entries(PROJECT_PREFIXES).find(([, prefix]) => id.startsWith(prefix))?.[0];
  const epics = project && join(playbook, "projects", project, "epics");
  if (!epics || !existsSync(epics)) return null;
  const number = id.match(/-(T\d{2})$/)[1];
  for (const epic of readdirSync(epics, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    const folder = join(epics, epic.name);
    for (const name of readdirSync(folder).filter((file) => file.startsWith(`${number}-`))) {
      const fields = parseFrontmatter(read(join(folder, name)));
      if (fields?.id === id) return { project, file: relative(playbook, join(folder, name)).replaceAll("\\", "/"), fields };
    }
  }
  return null;
}

function readRoadmap(playbook, id) {
  const found = findTask(playbook, id);
  if (!found) return null;
  const folder = join(playbook, "projects", found.project);
  const index = parseStatusIndex(existsSync(join(folder, "README.md")) ? read(join(folder, "README.md")) : "");
  const active = parseActive(existsSync(join(folder, "ACTIVE.md")) ? read(join(folder, "ACTIVE.md")) : "").find((block) => block.task === id) ?? null;
  const row = index.tasks.get(id);
  const dependsOn = listOf(found.fields.depends_on);
  const statusOf = (dependency) => findTask(playbook, dependency) && readStatus(playbook, dependency);
  return {
    task: {
      id,
      title: row?.title ?? null,
      project: found.project,
      repository: found.fields.repository ?? null,
      file: found.file,
      status: row?.status ?? null,
      priority: row?.priority ?? null,
      openDependencies: dependsOn.map((dependency) => ({ id: dependency, status: statusOf(dependency) ?? null })).filter((dependency) => dependency.status !== "DONE"),
      external: listOf(found.fields.external),
    },
    active: active && { branch: active.branch, nextAction: active.nextAction },
  };
}

function readStatus(playbook, id) {
  const project = Object.entries(PROJECT_PREFIXES).find(([, prefix]) => id.startsWith(prefix))?.[0];
  const path = join(playbook, "projects", project, "README.md");
  return existsSync(path) ? parseStatusIndex(read(path)).tasks.get(id)?.status ?? null : null;
}

export function parseWorktrees(porcelain) {
  return (porcelain ?? "")
    .split(/\n\n+/)
    .map((block) => ({
      path: block.match(/^worktree (.+)$/m)?.[1] ?? null,
      branch: block.match(/^branch refs\/heads\/(.+)$/m)?.[1] ?? null,
    }))
    .filter((worktree) => worktree.path);
}

function readBranch(repo, id, activeBranch, baseBranch) {
  const refs = (git(repo, "for-each-ref", "--format=%(refname:short)", "refs/heads", "refs/remotes/origin") ?? "").split("\n").filter(Boolean);
  const names = [...new Set(refs.map((ref) => ref.replace(/^origin\//, "")))];
  const candidates = names.filter((name) => name.includes(`/${id}-`) || name.startsWith(`${id}-`));
  const name = activeBranch ?? (candidates.length === 1 ? candidates[0] : null);
  if (!name) return { branch: null, candidates };

  const local = names.includes(name) && refs.includes(name);
  const ref = local ? name : refs.includes(`origin/${name}`) ? `origin/${name}` : null;
  if (!ref) return { branch: { name, exists: false }, candidates };

  const base = baseBranch && (refs.includes(`origin/${baseBranch}`) ? `origin/${baseBranch}` : refs.includes(baseBranch) ? baseBranch : null);
  const worktree = parseWorktrees(git(repo, "worktree", "list", "--porcelain")).find((entry) => entry.branch === name)?.path ?? null;
  const status = worktree === null ? null : git(worktree, "status", "--porcelain");
  return {
    branch: {
      name,
      exists: true,
      head: git(repo, "rev-parse", ref),
      worktree,
      commitsAhead: base ? Number(git(repo, "rev-list", "--count", `${base}..${ref}`)) : null,
      uncommitted: status === null ? null : status.split("\n").filter(Boolean).length,
    },
    candidates,
  };
}

function readPullRequest(repo, branch) {
  const output = run("gh", ["pr", "list", "--head", branch, "--state", "all", "--json", "number,state,url,headRefOid,isDraft", "--limit", "1"], repo);
  if (output === null) return "unknown";
  const [pr] = JSON.parse(output);
  return pr ? { number: pr.number, state: pr.state, url: pr.url, head: pr.headRefOid, draft: pr.isDraft } : null;
}

function readBaseBranch(repo) {
  const map = join(repo, MAP);
  if (existsSync(map)) {
    try {
      return { baseBranch: JSON.parse(read(map)).baseBranch ?? null, map: MAP };
    } catch {
      return { baseBranch: null, map: MAP };
    }
  }
  return { baseBranch: git(repo, "symbolic-ref", "--short", "refs/remotes/origin/HEAD")?.replace(/^origin\//, "") ?? null, map: null };
}

const stage = (skill, reason, extra = {}) => ({ skill, reason, ...extra });

// Pure: the facts in, the stage out. Mirrors the table "Resuming a delivery" of the contract.
export function deriveStage({ task, branch, artifacts, pullRequest }) {
  if (task.status === "DONE" || task.status === "CANCELLED") return stage("none", `The task is ${task.status}.`);
  if (pullRequest?.state === "MERGED") return stage("finish-task", "The pull request is merged and the task is not DONE.");

  if (pullRequest?.state === "OPEN") {
    const findings = artifacts.findings;
    const current = findings.exists && sameCommit(findings.commit, pullRequest.head ?? branch?.head);
    if (!current) return stage("review-pull-request", "The pull request has no findings report for its last commit.");
    if (findings.blocking > 0) return stage("implement-change", `The findings report has ${findings.blocking} blocking finding(s).`);
    if (findings.blocking === null) return stage("review-pull-request", "The findings report does not say how many findings block.");
    return stage("owner-merge", "The review has no blocking finding. The owner merges.");
  }

  if (!branch?.exists) {
    if (task.status === "READY" || task.status === "IN_PROGRESS") return stage("start-task", "The task has no branch.");
    const open = task.openDependencies.map((dependency) => dependency.id);
    return stage("refine-task", `The task is ${task.status}${open.length ? ` and waits on ${open.join(", ")}` : ""}.`);
  }

  if (!artifacts.baseline.exists) return stage("start-task", "The branch has no baseline in .delivery/.");
  const plan = artifacts.changePlan;
  if (!plan.exists) return stage("plan-change", "The branch has no change plan.");
  const stages = CLASS_STAGES[plan.class];
  if (!stages) return stage("plan-change", `The change plan has no known class (${plan.class ?? "missing"}).`);

  if (artifacts.evidence.exists && artifacts.evidence.current) {
    const reason = pullRequest === "unknown" ? "The evidence is current. Check first whether a pull request exists." : "The evidence is current and there is no pull request.";
    return stage("open-pull-request", reason);
  }
  if (branch.commitsAhead === 0 && branch.uncommitted === 0) {
    return stage(stages[0], `The change plan is a ${plan.class} and nothing changed since the plan.`, { classStages: stages });
  }
  return stage("change", `Run the first stage of the ${plan.class} class whose output is missing, then verify-change.`, { classStages: stages });
}

export function deliveryState(id, { playbook = PLAYBOOK_ROOT, repo, offline = false, pullRequest } = {}) {
  const roadmap = readRoadmap(playbook, id);
  if (!roadmap) return { error: `${id}: no task file in ${playbook}` };

  const root = git(repo ?? process.cwd(), "rev-parse", "--show-toplevel");
  const warnings = [];
  if (!root) warnings.push("No Git repository at the given path; Git facts are unknown.");
  const origin = root && git(root, "remote", "get-url", "origin");
  const matches = Boolean(origin && roadmap.task.repository && origin.toLowerCase().includes(roadmap.task.repository.toLowerCase()));
  if (root && !matches) warnings.push(`The repository at ${root} is not ${roadmap.task.repository}; pass --repo with the task repository.`);

  const { baseBranch, map } = root ? readBaseBranch(root) : { baseBranch: null, map: null };
  if (root && !map) warnings.push(`The repository has no ${MAP}; the base branch comes from origin/HEAD.`);
  const { branch, candidates } = root ? readBranch(root, id, roadmap.active?.branch ?? null, baseBranch) : { branch: null, candidates: [] };
  if (!branch && candidates.length > 1) warnings.push(`Several branches match ${id} and ACTIVE.md names none: ${candidates.join(", ")}.`);

  const folder = branch?.worktree ? join(branch.worktree, ".delivery", id) : null;
  const artifacts = readArtifacts(folder, branch?.head);
  const pr = branch?.exists ? (pullRequest ?? (offline ? () => "unknown" : readPullRequest))(root, branch.name) : null;

  const facts = { task: roadmap.task, branch, artifacts, pullRequest: pr };
  const next = deriveStage(facts);
  const catalog = existsSync(join(playbook, CONTRACT)) ? readCatalog(read(join(playbook, CONTRACT))) : [];
  const skillState = catalog.find((entry) => entry.skill === next.skill)?.state ?? null;

  return {
    ...roadmap,
    repository: { root, origin, matchesTask: matches, baseBranch, map },
    branch,
    artifacts,
    pullRequest: pr,
    stage: { ...next, skillState },
    warnings,
  };
}

function main(argv) {
  const id = argv.find((value) => TASK_ID.test(value));
  const repoIndex = argv.indexOf("--repo");
  if (!id) {
    console.error("Usage: node scripts/delivery-state.mjs <task ID> [--repo <repository root>] [--offline]");
    return 2;
  }
  const state = deliveryState(id, { repo: repoIndex >= 0 ? resolve(argv[repoIndex + 1]) : undefined, offline: argv.includes("--offline") });
  console.log(JSON.stringify(state, null, 2));
  return state.error ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) process.exitCode = main(process.argv.slice(2));
