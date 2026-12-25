import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, test } from "node:test";

import { CLASS_STAGES, deliveryState, deriveStage, findPlaybook, parseArtifact, parseStageOutputs, parseWorktrees, sameCommit, selectDeliveryBranch } from "./delivery-state.mjs";

const HEAD = "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678";
const OTHER = "ffffffffffffffffffffffffffffffffffffffff";
const task = (status = "READY", openDependencies = []) => ({ id: "PB-E01-T01", status, openDependencies });
const none = { exists: false };
const artifacts = (overrides = {}) => ({ baseline: none, changePlan: none, evidence: none, findings: none, ...overrides });
const branch = (overrides = {}) => ({ name: "claude/PB-E01-T01-x", exists: true, head: HEAD, commitsAhead: 0, uncommitted: 0, ...overrides });
const baseline = { exists: true, commit: HEAD.slice(0, 7), current: true };
const plan = (cls = "feature") => ({ exists: true, commit: HEAD, class: cls, current: true });
const verified = { exists: true, commit: HEAD, current: true };
const outputs = (...stages) => ({ exists: true, stages });

describe("deriveStage follows the table of Resuming a delivery", () => {
  test("a task that is not ready goes to refine-task", () => {
    const result = deriveStage({ task: task("PLANNED", [{ id: "PB-E00-T09", status: "READY" }]), branch: null, artifacts: artifacts(), pullRequest: null });
    assert.equal(result.skill, "refine-task");
    assert.match(result.reason, /PB-E00-T09/);
  });

  test("a READY task with no branch goes to start-task", () => {
    assert.equal(deriveStage({ task: task(), branch: null, artifacts: artifacts(), pullRequest: null }).skill, "start-task");
  });

  test("a branch without a baseline goes back to start-task", () => {
    assert.equal(deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts(), pullRequest: null }).skill, "start-task");
  });

  test("a branch with a baseline and no change plan goes to plan-change", () => {
    assert.equal(deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ baseline }), pullRequest: null }).skill, "plan-change");
  });

  test("a change plan without a known class goes back to plan-change", () => {
    const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ baseline, changePlan: plan("other") }), pullRequest: null });
    assert.equal(result.skill, "plan-change");
  });

  for (const [cls, stages] of Object.entries(CLASS_STAGES)) {
    test(`a ${cls} plan with nothing changed starts at ${stages[0]}`, () => {
      const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ baseline, changePlan: plan(cls) }), pullRequest: null });
      assert.equal(result.skill, stages[0]);
      assert.deepEqual(result.classStages, stages);
    });
  }

  test("a plan with changes and no stage outputs starts at the first stage of its class", () => {
    const result = deriveStage({
      task: task("IN_PROGRESS"),
      branch: branch({ commitsAhead: 2 }),
      artifacts: artifacts({ baseline, changePlan: plan("fix"), evidence: { exists: true, commit: OTHER, current: false } }),
      pullRequest: null,
    });
    assert.equal(result.skill, "write-tests");
    assert.deepEqual(result.classStages, CLASS_STAGES.fix);
    assert.match(result.reason, /stage-outputs\.md/);
  });

  test("the first class stage without a line in stage-outputs.md runs next", () => {
    const cases = [
      ["feature", [], "implement-change"],
      ["feature", ["Implement"], "write-tests"],
      ["feature", ["Implement", "Test", "Document"], "write-changelog"],
      ["fix", ["Test", "Implement"], "write-documentation"],
      ["fix", ["Test", "Implement", "Document", "Record"], "verify-change"],
      ["feature", ["Implement", "Test"], "write-documentation"],
      ["fix", ["Test"], "implement-change"],
      ["fix", ["Test", "Implement", "Document"], "write-changelog"],
      ["feature", ["Implement", "Test", "Document", "Record"], "verify-change"],
      ["documentation", ["Document"], "verify-change"],
    ];
    for (const [cls, done, expected] of cases) {
      const result = deriveStage({
        task: task("IN_PROGRESS"),
        branch: branch({ commitsAhead: 1 }),
        artifacts: artifacts({ baseline, changePlan: plan(cls), stageOutputs: outputs(...done) }),
        pullRequest: null,
      });
      assert.equal(result.skill, expected, `${cls} after ${done.join(", ")}`);
    }
  });

  test("current evidence goes to review before a pull request, unless the findings are for its commit", () => {
    const evidence = { exists: true, commit: HEAD, current: true };
    const skillOf = (findings) =>
      deriveStage({ task: task("IN_PROGRESS"), branch: branch({ commitsAhead: 1 }), artifacts: artifacts({ baseline, changePlan: plan(), evidence, findings }), pullRequest: null }).skill;
    assert.equal(skillOf(none), "review-pull-request");
    assert.equal(skillOf({ exists: true, commit: OTHER, blocking: 0 }), "review-pull-request");
    assert.equal(skillOf({ exists: true, commit: HEAD, blocking: null }), "review-pull-request");
    assert.equal(skillOf({ exists: true, commit: HEAD, blocking: 1 }), "implement-change");
  });

  test("current evidence and a clean review without a pull request goes to open-pull-request", () => {
    const evidence = { exists: true, commit: HEAD, current: true };
    const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch({ commitsAhead: 1 }), artifacts: artifacts({ baseline, changePlan: plan(), evidence, findings: { exists: true, commit: HEAD, blocking: 0 } }), pullRequest: null });
    assert.equal(result.skill, "open-pull-request");
  });

  test("an unknown pull request says to check it before proposing", () => {
    const evidence = { exists: true, commit: HEAD, current: true };
    const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch({ commitsAhead: 1 }), artifacts: artifacts({ baseline, changePlan: plan(), evidence, findings: { exists: true, commit: HEAD, blocking: 0 } }), pullRequest: "unknown" });
    assert.equal(result.skill, "open-pull-request");
    assert.match(result.reason, /Check first/);
  });

  test("an open pull request without evidence for its head goes to verify-change before review", () => {
    for (const evidence of [none, { exists: true, commit: OTHER, current: false }]) {
      const findings = { exists: true, commit: HEAD, blocking: 0 };
      const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ evidence, findings }), pullRequest: { state: "OPEN", head: HEAD } });
      assert.equal(result.skill, "verify-change");
    }
  });

  test("an open pull request without findings for its last commit goes to review-pull-request", () => {
    const findings = { exists: true, commit: OTHER, blocking: 0 };
    const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ evidence: verified, findings }), pullRequest: { state: "OPEN", head: HEAD } });
    assert.equal(result.skill, "review-pull-request");
  });

  test("blocking findings send the work back to implement-change", () => {
    const findings = { exists: true, commit: HEAD, blocking: 2 };
    const result = deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ evidence: verified, findings }), pullRequest: { state: "OPEN", head: HEAD } });
    assert.equal(result.skill, "implement-change");
  });

  test("findings that do not count the blocking ones are reviewed again", () => {
    const findings = { exists: true, commit: HEAD, blocking: null };
    assert.equal(deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ evidence: verified, findings }), pullRequest: { state: "OPEN", head: HEAD } }).skill, "review-pull-request");
  });

  test("a review without blocking findings leaves the merge to the owner", () => {
    const findings = { exists: true, commit: HEAD, blocking: 0 };
    assert.equal(deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts({ evidence: verified, findings }), pullRequest: { state: "OPEN", head: HEAD } }).skill, "owner-merge");
  });

  test("a merged pull request and a task that is not DONE goes to finish-task", () => {
    assert.equal(deriveStage({ task: task("IN_PROGRESS"), branch: branch(), artifacts: artifacts(), pullRequest: { state: "MERGED" } }).skill, "finish-task");
  });

  test("a DONE task has no stage", () => {
    assert.equal(deriveStage({ task: task("DONE"), branch: null, artifacts: artifacts(), pullRequest: null }).skill, "none");
  });
});

describe("selectDeliveryBranch", () => {
  const delivery = () => ({ state: "MERGED", files: ["projects/playbook/README.md", "scripts/thing.mjs"] });
  const planning = () => ({ state: "MERGED", files: ["projects/playbook/README.md"] });

  test("a READY task in the playbook takes a code pull request only when it adds the task file", () => {
    const candidates = ["claude/PB-E01-T01-x"];
    assert.equal(selectDeliveryBranch({ status: "READY", activeBranch: null, candidates, pullRequestOf: delivery, createsTask: () => false }).name, null);
    assert.equal(selectDeliveryBranch({ status: "READY", activeBranch: null, candidates, pullRequestOf: delivery, createsTask: () => true }).name, candidates[0]);
  });

  test("ACTIVE.md wins, planning pull requests never deliver, and an unknown pull request counts only in progress", () => {
    const candidates = ["claude/PB-E01-T01-a", "claude/PB-E01-T01-b"];
    assert.deepEqual(selectDeliveryBranch({ status: "IN_PROGRESS", activeBranch: candidates[1], candidates, pullRequestOf: planning }), { name: candidates[1], ignored: [candidates[0]] });
    assert.equal(selectDeliveryBranch({ status: "IN_PROGRESS", activeBranch: null, candidates: [candidates[0]], pullRequestOf: planning }).name, null);
    assert.equal(selectDeliveryBranch({ status: "IN_PROGRESS", activeBranch: null, candidates: [candidates[0]], pullRequestOf: () => "unknown" }).name, candidates[0]);
    assert.equal(selectDeliveryBranch({ status: "READY", activeBranch: null, candidates: [candidates[0]], pullRequestOf: () => "unknown", createsTask: () => false }).name, null);
    assert.equal(selectDeliveryBranch({ status: "READY", activeBranch: null, candidates: [candidates[0]], pullRequestOf: () => "unknown", createsTask: () => true }).name, candidates[0]);
    assert.equal(selectDeliveryBranch({ status: "READY", activeBranch: null, candidates: [candidates[0]], pullRequestOf: () => null, createsTask: () => true }).name, candidates[0]);
    assert.equal(selectDeliveryBranch({ status: "BLOCKED", activeBranch: candidates[0], candidates, pullRequestOf: delivery }).name, null);
  });
});

describe("artifact and Git parsing", () => {
  test("parseStageOutputs reads the stage names of finished class stages", () => {
    assert.deepEqual(parseStageOutputs("# Stage outputs\n\nImplement: done.\nTest (contract fallback): two tests.\nReview: not a class stage.\nRecord: no changelog policy.\n"), ["Implement", "Test", "Record"]);
  });

  test("parseArtifact reads the header lines", () => {
    assert.deepEqual(parseArtifact("# Findings\n\nCommit: abc1234\nBlocking: 3\n"), { commit: "abc1234", class: null, blocking: 3 });
    for (const count of ["none", "-1", "1.5"]) assert.equal(parseArtifact(`Commit: abc1234\nBlocking: ${count}\n`).blocking, null);
    assert.deepEqual(parseArtifact("Commit: abc1234\nClass: Tooling\n"), { commit: "abc1234", class: "tooling", blocking: null });
  });

  test("sameCommit accepts a short hash of seven characters or more", () => {
    assert.equal(sameCommit(HEAD.slice(0, 7), HEAD), true);
    assert.equal(sameCommit(HEAD.slice(0, 6), HEAD), false);
    assert.equal(sameCommit(OTHER, HEAD), false);
    assert.equal(sameCommit(null, HEAD), false);
  });

  test("parseWorktrees reads paths and branches", () => {
    const porcelain = "worktree /a\nHEAD 1\nbranch refs/heads/main\n\nworktree /b\nHEAD 2\ndetached\n";
    assert.deepEqual(parseWorktrees(porcelain), [{ path: "/a", branch: "main" }, { path: "/b", branch: null }]);
  });
});

describe("deliveryState reads a fixture playbook and repository", () => {
  let root;
  let playbook;
  let repo;
  const write = (base, files) => {
    for (const [name, content] of Object.entries(files)) {
      mkdirSync(dirname(join(base, name)), { recursive: true });
      writeFileSync(join(base, name), content);
    }
  };
  const git = (cwd, ...args) => execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "delivery-state-"));
    playbook = join(root, "playbook");
    repo = join(root, "repo");
    write(playbook, {
      "projects/playbook/README.md": [
        "| ID | Status | Priority | Task | Depends on |",
        "| --- | --- | --- | --- | --- |",
        "| PB-E01-T01 | IN_PROGRESS | P2 | [Build the thing](epics/E01-x/T01-build-thing.md) | PB-E01-T02 |",
        "| PB-E01-T02 | DONE | — | [Plan the thing](epics/E01-x/T02-plan-thing.md) | — |",
        "",
      ].join("\n"),
      "projects/playbook/ACTIVE.md": "# Active task\n\n- **Task:** [PB-E01-T01](epics/E01-x/T01-build-thing.md)\n- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E01-T01-build-thing`\n- **Main input:** `x`\n- **Next action:** Plan the change.\n\n## Resumption and parallel work\n",
      "projects/playbook/epics/E01-x/T01-build-thing.md": "---\nid: PB-E01-T01\nepic: PB-E01\nproject: playbook\nrepository: fradelli/example\ndepends_on: [PB-E01-T02]\n---\n\n# Build the thing\n",
      "projects/playbook/epics/E01-x/T02-plan-thing.md": "---\nid: PB-E01-T02\nepic: PB-E01\nproject: playbook\nrepository: fradelli/example\ndepends_on: []\n---\n\n# Plan the thing\n",
      "docs/agents/delivery-pipeline.md": "# Contract\n\n## Skill catalog\n\n| Skill | Role | Owns | State | Task |\n| --- | --- | --- | --- | --- |\n| `plan-change` | Plan | The change plan | available | PB-E05-T05 |\n| `implement-change` | Code | Code | planned | PB-E05-T05 |\n\n## Next\n",
    });
    mkdirSync(repo);
    git(repo, "init", "-q", "-b", "main");
    git(repo, "remote", "add", "origin", "https://github.com/fradelli/example.git");
    write(repo, { "README.md": "example\n", ".gitignore": ".delivery/\n" });
    git(repo, "add", ".");
    git(repo, "commit", "-q", "-m", "init");
    git(repo, "update-ref", "refs/remotes/origin/main", "HEAD");
    git(repo, "symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/main");
  });

  afterEach(() => rmSync(root, { recursive: true, force: true }));

  test("an IN_PROGRESS task whose branch is missing goes to start-task", () => {
    const state = deliveryState("PB-E01-T01", { playbook, repo, offline: true });
    assert.equal(state.task.title, "Build the thing");
    assert.deepEqual(state.task.openDependencies, []);
    assert.equal(state.active.branch, "claude/PB-E01-T01-build-thing");
    assert.equal(state.repository.matchesTask, true);
    assert.equal(state.repository.baseBranch, "main");
    assert.equal(state.branch.exists, false);
    assert.equal(state.stage.skill, "start-task");
  });

  test("a worktree with a baseline goes to plan-change, an available skill", () => {
    const worktree = join(root, "worktree");
    git(repo, "worktree", "add", "-q", "-b", "claude/PB-E01-T01-build-thing", worktree, "main");
    const head = git(worktree, "rev-parse", "HEAD");
    write(worktree, { ".delivery/PB-E01-T01/baseline.md": `# Baseline\n\nCommit: ${head}\n` });
    const state = deliveryState("PB-E01-T01", { playbook, repo, offline: true });
    assert.equal(state.branch.worktree.replaceAll("\\", "/").toLowerCase().endsWith("/worktree"), true);
    assert.equal(state.branch.commitsAhead, 0);
    assert.equal(state.branch.uncommitted, 0);
    assert.equal(state.artifacts.baseline.current, true);
    assert.deepEqual(state.stage, { skill: "plan-change", reason: "The branch has no change plan.", skillState: "available" });
  });

  test("a stopped delivery resumes at the first stage of its class", () => {
    const worktree = join(root, "worktree");
    git(repo, "worktree", "add", "-q", "-b", "claude/PB-E01-T01-build-thing", worktree, "main");
    const head = git(worktree, "rev-parse", "HEAD");
    write(worktree, {
      ".delivery/PB-E01-T01/baseline.md": `Commit: ${head}\n`,
      ".delivery/PB-E01-T01/change-plan.md": `Commit: ${head}\nClass: fix\n`,
    });
    const state = deliveryState("PB-E01-T01", { playbook, repo, pullRequest: () => null });
    assert.equal(state.stage.skill, "write-tests");
    assert.equal(state.stage.skillState, null);
  });

  const setStatus = (status, active = false) => {
    write(playbook, {
      "projects/playbook/README.md": [
        "| ID | Status | Priority | Task | Depends on |",
        "| --- | --- | --- | --- | --- |",
        `| PB-E01-T01 | ${status} | P2 | [Build the thing](epics/E01-x/T01-build-thing.md) | PB-E01-T02 |`,
        "| PB-E01-T02 | DONE | — | [Plan the thing](epics/E01-x/T02-plan-thing.md) | — |",
        "",
      ].join("\n"),
      "projects/playbook/ACTIVE.md": active
        ? "# Active task\n\n- **Task:** [PB-E01-T01](epics/E01-x/T01-build-thing.md)\n- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E01-T01-build-thing`\n- **Main input:** `x`\n- **Next action:** Build.\n\n## Resumption and parallel work\n"
        : "# Active task\n\nNo task selected.\n\n## Resumption and parallel work\n",
    });
  };
  const planningBranch = "claude/PB-E01-T01-plan-the-thing";
  const merged = (files) => () => ({ number: 7, state: "MERGED", head: HEAD, files });

  test("a merged planning branch of a PLANNED task goes to refine-task and is named in a warning", () => {
    setStatus("PLANNED");
    git(repo, "branch", planningBranch);
    for (const pullRequest of [merged(["projects/playbook/epics/E01-x/T01-build-thing.md"]), () => "unknown"]) {
      const state = deliveryState("PB-E01-T01", { playbook, repo, pullRequest });
      assert.equal(state.stage.skill, "refine-task");
      assert.ok(state.warnings.some((warning) => warning.includes(planningBranch)));
    }
  });

  test("a merged planning branch of a READY task goes to start-task", () => {
    setStatus("READY");
    git(repo, "branch", planningBranch);
    const state = deliveryState("PB-E01-T01", { playbook, repo, pullRequest: merged(["projects/playbook/README.md", "projects/playbook/epics/E01-x/T01-build-thing.md"]) });
    assert.equal(state.stage.skill, "start-task");
    assert.ok(state.warnings.some((warning) => warning.includes(planningBranch)));
  });

  test("a merged fast-track pull request of a READY task goes to finish-task", () => {
    setStatus("READY");
    git(repo, "branch", "claude/PB-E01-T01-build-thing");
    const state = deliveryState("PB-E01-T01", { playbook, repo, pullRequest: merged(["projects/playbook/epics/E01-x/T01-build-thing.md", "scripts/thing.mjs"]) });
    assert.equal(state.stage.skill, "finish-task");
  });

  test("in the playbook, only the branch that adds the task file with a change outside projects/ delivers a READY task", () => {
    setStatus("READY");
    const taskFile = "projects/playbook/epics/E01-x/T01-build-thing.md";
    const taskText = "---\nid: PB-E01-T01\nepic: PB-E01\nproject: playbook\nrepository: fradelli/example\ndepends_on: [PB-E01-T02]\n---\n\n# Build the thing\n";
    git(playbook, "init", "-q", "-b", "main");
    git(playbook, "remote", "add", "origin", "https://github.com/fradelli/example.git");
    git(playbook, "add", ".");
    git(playbook, "reset", "-q", "--", taskFile);
    git(playbook, "commit", "-q", "-m", "roadmap without the task");
    // Both branches leave main before the task file exists: the fast track also changes code, the squash-merged
    // planning branch changes only projects/.
    const fastTrack = "claude/PB-E01-T01-build-thing";
    const squashedPlanning = "claude/PB-E01-T01-add-the-thing";
    for (const [name, files] of [[fastTrack, { [taskFile]: taskText, "scripts/thing.mjs": "export {};\n" }], [squashedPlanning, { [taskFile]: taskText }]]) {
      const worktree = join(root, name.replaceAll("/", "-"));
      git(playbook, "worktree", "add", "-q", "-b", name, worktree, "main");
      write(worktree, files);
      git(worktree, "add", ".");
      git(worktree, "commit", "-q", "-m", name);
    }
    git(playbook, "add", taskFile);
    git(playbook, "commit", "-q", "-m", "merge the fast track");
    git(playbook, "branch", planningBranch);
    git(playbook, "update-ref", "refs/remotes/origin/main", "HEAD");
    git(playbook, "symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/main");
    const code = merged([taskFile, "scripts/thing.mjs"]);
    for (const pullRequest of [() => null, () => "unknown", code]) {
      const state = deliveryState("PB-E01-T01", { playbook, repo: playbook, pullRequest });
      assert.equal(state.branch?.name, fastTrack);
      assert.ok(state.warnings.some((warning) => warning.includes(planningBranch) && warning.includes(squashedPlanning)));
    }
    assert.equal(deliveryState("PB-E01-T01", { playbook, repo: playbook, pullRequest: code }).stage.skill, "finish-task");
  });

  test("the baseline and the change plan stay current after later commits, and old evidence does not", () => {
    const worktree = join(root, "worktree");
    git(repo, "worktree", "add", "-q", "-b", "claude/PB-E01-T01-build-thing", worktree, "main");
    const start = git(worktree, "rev-parse", "HEAD");
    write(worktree, {
      ".delivery/PB-E01-T01/baseline.md": `Commit: ${start}\n`,
      ".delivery/PB-E01-T01/change-plan.md": `Commit: ${start}\nClass: feature\n`,
      ".delivery/PB-E01-T01/evidence.md": `Commit: ${start}\n`,
      "thing.txt": "thing\n",
    });
    git(worktree, "add", "thing.txt");
    git(worktree, "commit", "-q", "-m", "build the thing");
    const state = deliveryState("PB-E01-T01", { playbook, repo, pullRequest: () => null });
    assert.equal(state.artifacts.baseline.current, true);
    assert.equal(state.artifacts.changePlan.current, true);
    assert.equal(state.artifacts.evidence.current, false);
  });

  test("a repository that is not the task repository is reported", () => {
    git(repo, "remote", "set-url", "origin", "https://github.com/fradelli/other.git");
    const state = deliveryState("PB-E01-T01", { playbook, repo, offline: true });
    assert.equal(state.repository.matchesTask, false);
    assert.ok(state.warnings.some((warning) => warning.includes("--repo")));
  });

  test("the roadmap comes from the main checkout of the playbook, unless the task exists only on the branch", () => {
    git(playbook, "init", "-q", "-b", "main");
    git(playbook, "add", ".");
    git(playbook, "commit", "-q", "-m", "roadmap");
    const worktree = join(root, "planning");
    git(playbook, "worktree", "add", "-q", "-b", "claude/PB-E01-T03-plan", worktree, "main");
    write(worktree, {
      "projects/playbook/epics/E01-x/T03-new-thing.md": "---\nid: PB-E01-T03\nepic: PB-E01\nproject: playbook\nrepository: fradelli/example\ndepends_on: []\n---\n\n# New thing\n",
    });
    const same = (a, b) => assert.equal(realpathSync.native(a), realpathSync.native(b));
    same(findPlaybook(worktree, "PB-E01-T01"), playbook);
    same(findPlaybook(worktree, "PB-E01-T03"), worktree);
    same(findPlaybook(playbook, "PB-E01-T01"), playbook);
    same(findPlaybook(repo, "PB-E01-T01"), repo);
  });

  test("a worktree reads the uncommitted status of the main checkout and its own skill catalog", () => {
    const contract = "docs/agents/delivery-pipeline.md";
    const catalog = (state) => readFileSync(join(playbook, contract), "utf8").replace(/^(\| `plan-change` \|.*\| )available( \|.*)$/m, `$1${state}$2`);
    setStatus("PLANNED");
    git(playbook, "init", "-q", "-b", "main");
    git(playbook, "add", ".");
    git(playbook, "commit", "-q", "-m", "roadmap");
    const checkout = join(root, "skill-change");
    git(playbook, "worktree", "add", "-q", "-b", "claude/PB-E01-T04-change-skill", checkout, "main");
    write(checkout, { [contract]: catalog("planned") });
    setStatus("IN_PROGRESS", true);
    const delivery = join(root, "worktree");
    git(repo, "worktree", "add", "-q", "-b", "claude/PB-E01-T01-build-thing", delivery, "main");
    write(delivery, { ".delivery/PB-E01-T01/baseline.md": `Commit: ${git(delivery, "rev-parse", "HEAD")}\n` });
    const state = deliveryState("PB-E01-T01", { playbook: checkout, repo, offline: true });
    assert.equal(state.task.status, "IN_PROGRESS");
    assert.equal(realpathSync.native(state.playbook), realpathSync.native(playbook));
    assert.equal(state.stage.skill, "plan-change");
    assert.equal(state.stage.skillState, "planned");
  });

  test("an unknown task returns an error", () => {
    assert.match(deliveryState("PB-E01-T09", { playbook, repo }).error, /no task file/);
  });
});
