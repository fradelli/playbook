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

// The output line each class stage writes to .delivery/<ID>/stage-outputs.md.
export const STAGE_NAMES = {
  "implement-change": "Implement",
  "write-tests": "Test",
  "write-documentation": "Document",
  "write-changelog": "Record",
};

// The stages between Plan the change and Review, per change class.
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
// Two paths belong to one repository when they share the Git common directory, so worktrees of the playbook match.
const commonDir = (path) => git(path, "rev-parse", "--path-format=absolute", "--git-common-dir");
const sameRepository = (a, b) => {
  const [first, second] = [commonDir(a), commonDir(b)];
  return Boolean(first && second) && resolve(first).toLowerCase() === resolve(second).toLowerCase();
};

// An artifact describes the commit on its "Commit:" line; a short hash of at least seven characters matches.
export function sameCommit(recorded, head) {
  if (!recorded || !head || recorded.length < 7) return false;
  return head.startsWith(recorded) || recorded.startsWith(head);
}

// Header lines of an artifact: "Commit: <hash>", "Class: <class>", "Blocking: <count>".
export function parseArtifact(text) {
  const field = (name) => text.match(new RegExp(`^${name}:\\s*(\\S+)`, "mi"))?.[1] ?? null;
  const blocking = field("Blocking");
  return { commit: field("Commit"), class: field("Class")?.toLowerCase() ?? null, blocking: /^\d+$/.test(blocking ?? "") ? Number(blocking) : null };
}

// One line per finished class stage: "Implement: ...", "Test (contract fallback): ...".
export function parseStageOutputs(text) {
  const names = Object.values(STAGE_NAMES);
  return [...text.matchAll(/^([A-Z][a-z]+)\b[^:\n]*:/gm)].map((match) => match[1]).filter((name) => names.includes(name));
}

// The baseline and the change plan describe where the delivery started, so they stay current while their commit is
// the head or one of its ancestors. Evidence and findings describe the head itself.
const FROM_START = new Set(["baseline", "changePlan"]);

export function readArtifacts(folder, head, isAncestor = () => false) {
  const entries = Object.entries(ARTIFACTS).map(([key, name]) => {
    const path = folder && join(folder, name);
    if (!path || !existsSync(path)) return [key, { exists: false }];
    const fields = parseArtifact(read(path));
    const current = sameCommit(fields.commit, head) || (FROM_START.has(key) && Boolean(fields.commit) && isAncestor(fields.commit));
    return [key, { exists: true, ...fields, current }];
  });
  const outputs = folder && join(folder, "stage-outputs.md");
  const stageOutputs = outputs && existsSync(outputs) ? { exists: true, stages: parseStageOutputs(read(outputs)) } : { exists: false, stages: [] };
  return { ...Object.fromEntries(entries), stageOutputs };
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

// The main checkout holds the uncommitted status, so every worktree reads the roadmap there. A task that exists only on
// a planning branch is read in its own checkout.
export function findPlaybook(checkout, id) {
  const common = commonDir(checkout);
  const main = common && dirname(common);
  return main && findTask(main, id) ? main : checkout;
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

// A pull request that changes only roadmap files under projects/ plans the task; it does not deliver it.
export const isPlanningPullRequest = (pullRequest) =>
  Array.isArray(pullRequest?.files) && pullRequest.files.length > 0 && pullRequest.files.every((file) => file.startsWith("projects/"));

// The delivery branch of a task, as "Resuming a delivery" defines it. Pure: the facts in, the branch name and the
// ignored candidates out. `pullRequestOf` returns the pull request of a branch, null, or "unknown". `createsTask`
// says whether a branch adds the task file; outside the playbook no branch plans a task, so every branch may deliver.
export function selectDeliveryBranch({ status, activeBranch, candidates, pullRequestOf, createsTask = () => true }) {
  if (status !== "READY" && status !== "IN_PROGRESS") return { name: null, ignored: candidates };
  if (activeBranch) return { name: activeBranch, ignored: candidates.filter((name) => name !== activeBranch) };
  const delivering = candidates.filter((name) => {
    const pullRequest = pullRequestOf(name);
    if (pullRequest && pullRequest !== "unknown" && isPlanningPullRequest(pullRequest)) return false;
    // A READY task has not started; only a fast-track branch, which adds the task with its change, delivers it,
    // with or without a pull request.
    return status === "IN_PROGRESS" || createsTask(name);
  });
  const name = delivering.length === 1 ? delivering[0] : null;
  return { name, ignored: candidates.filter((candidate) => candidate !== name) };
}

function readBranch(repo, id, { status, activeBranch, baseBranch, pullRequestOf, taskFile }) {
  const refs = (git(repo, "for-each-ref", "--format=%(refname:short)", "refs/heads", "refs/remotes/origin") ?? "").split("\n").filter(Boolean);
  const names = [...new Set(refs.map((ref) => ref.replace(/^origin\//, "")))];
  const candidates = names.filter((name) => name.includes(`/${id}-`) || name.startsWith(`${id}-`));
  const refOf = (name) => (refs.includes(name) ? name : `origin/${name}`);
  const baseRef = baseBranch && (refs.includes(`origin/${baseBranch}`) ? `origin/${baseBranch}` : baseBranch);
  // In the playbook, a fast-track branch adds the task: the task file is missing where the branch left the base, and the
  // branch changes a file outside projects/, which a squash-merged planning branch never does.
  const createsTask = taskFile
    ? (name) => {
        const fork = baseRef && git(repo, "merge-base", refOf(name), baseRef);
        if (!fork || git(repo, "cat-file", "-e", `${fork}:${taskFile}`) !== null) return false;
        const changed = (git(repo, "diff", "--name-only", fork, refOf(name)) ?? "").split("\n").filter(Boolean);
        return changed.some((file) => !file.startsWith("projects/"));
      }
    : undefined;
  const { name, ignored } = selectDeliveryBranch({ status, activeBranch, candidates, pullRequestOf, createsTask });
  if (!name) return { branch: null, candidates, ignored };

  const local = names.includes(name) && refs.includes(name);
  const ref = local ? name : refs.includes(`origin/${name}`) ? `origin/${name}` : null;
  if (!ref) return { branch: { name, exists: false }, candidates, ignored };

  const base = baseBranch && (refs.includes(`origin/${baseBranch}`) ? `origin/${baseBranch}` : refs.includes(baseBranch) ? baseBranch : null);
  const worktree = parseWorktrees(git(repo, "worktree", "list", "--porcelain")).find((entry) => entry.branch === name)?.path ?? null;
  const porcelain = worktree === null ? null : git(worktree, "status", "--porcelain");
  return {
    branch: {
      name,
      exists: true,
      head: git(repo, "rev-parse", ref),
      worktree,
      commitsAhead: base ? Number(git(repo, "rev-list", "--count", `${base}..${ref}`)) : null,
      uncommitted: porcelain === null ? null : porcelain.split("\n").filter(Boolean).length,
    },
    candidates,
    ignored,
  };
}

function readPullRequest(repo, branch) {
  const output = run("gh", ["pr", "list", "--head", branch, "--state", "all", "--json", "number,state,url,headRefOid,isDraft,files", "--limit", "1"], repo);
  if (output === null) return "unknown";
  const [pr] = JSON.parse(output);
  return pr ? { number: pr.number, state: pr.state, url: pr.url, head: pr.headRefOid, draft: pr.isDraft, files: (pr.files ?? []).map((file) => file.path) } : null;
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

  const reviewStage = (head) => {
    const { findings } = artifacts;
    if (!findings.exists || !sameCommit(findings.commit, head)) return stage("review-pull-request", "The last commit has no findings report.");
    if (findings.blocking === null) return stage("review-pull-request", "The findings report does not say how many findings block.");
    if (findings.blocking > 0) return stage("implement-change", `The findings report has ${findings.blocking} blocking finding(s).`);
    return null;
  };

  if (pullRequest?.state === "OPEN") {
    const head = pullRequest.head ?? branch?.head;
    if (!artifacts.evidence?.exists || !sameCommit(artifacts.evidence.commit, head)) {
      return stage("verify-change", "The pull request has no evidence for its last commit.");
    }
    const review = reviewStage(head);
    if (review) return review;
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
    const review = reviewStage(branch.head);
    if (review) return review;
    const reason = pullRequest === "unknown" ? "The evidence and the review are current. Check first whether a pull request exists." : "The evidence and the review are current and there is no pull request.";
    return stage("open-pull-request", reason);
  }
  if (branch.commitsAhead === 0 && branch.uncommitted === 0) {
    return stage(stages[0], `The change plan is a ${plan.class} and nothing changed since the plan.`, { classStages: stages });
  }
  const done = artifacts.stageOutputs?.stages ?? [];
  const missing = stages.find((skill) => skill === "verify-change" || !done.includes(STAGE_NAMES[skill]));
  const reason =
    missing === "verify-change"
      ? `Every ${plan.class} stage has its line in stage-outputs.md and the evidence is not current.`
      : `${STAGE_NAMES[missing]} is the first ${plan.class} stage without a line in stage-outputs.md.`;
  return stage(missing, reason, { classStages: stages });
}

export function deliveryState(id, { playbook: checkout = PLAYBOOK_ROOT, repo, offline = false, pullRequest } = {}) {
  const playbook = findPlaybook(checkout, id);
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
  const pullRequestOf = (name) => (pullRequest ?? (offline ? () => "unknown" : readPullRequest))(root, name);
  const { branch, ignored } = root
    ? readBranch(root, id, { status: roadmap.task.status, activeBranch: roadmap.active?.branch ?? null, baseBranch, pullRequestOf, taskFile: sameRepository(root, playbook) ? roadmap.task.file : null })
    : { branch: null, ignored: [] };
  if (ignored.length) {
    warnings.push(
      `Not taken as the delivery branch of ${id}: ${ignored.join(", ")}. A delivery branch is named in ACTIVE.md, is the only non-planning branch of an IN_PROGRESS task, or adds the task file of a READY task.`,
    );
  }

  const folder = branch?.worktree ? join(branch.worktree, ".delivery", id) : null;
  const isAncestor = (commit) => Boolean(branch?.head) && run("git", ["merge-base", "--is-ancestor", commit, branch.head], root) !== null;
  const artifacts = readArtifacts(folder, branch?.head, isAncestor);
  const pr = branch?.exists ? pullRequestOf(branch.name) : null;

  const facts = { task: roadmap.task, branch, artifacts, pullRequest: pr };
  const next = deriveStage(facts);
  // The workflows load from the checkout that runs the script, so their availability comes from it too.
  const catalog = existsSync(join(checkout, CONTRACT)) ? readCatalog(read(join(checkout, CONTRACT))) : [];
  const skillState = catalog.find((entry) => entry.skill === next.skill)?.state ?? null;

  return {
    playbook,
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
