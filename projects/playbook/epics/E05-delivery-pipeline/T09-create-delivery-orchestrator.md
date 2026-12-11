---
id: PB-E05-T09
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T02]
---

# Create the delivery orchestrator

## Objective

One command says where a task stands and which skill each stage uses, runs the stages in order from the brief to the review, and resumes from the stage where the work stopped.

## Context

- The stage skills are still planned. The orchestrator runs a stage from its row in the contract until the catalog marks its skill as available, so each later skill task only switches its stage to the skill.
- Sessions start a task with no shared way to find its stage, so each one rereads the task and chooses its own order.
- PRs #76, #77, #78, and #81 merged the deliverables. A check on 2026-12-10 found that `scripts/delivery-state.mjs` misroutes a task with a merged planning branch, an open pull request without evidence for its head, and a change whose class stages are partly done; the subtasks below close each case.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).
- 2026-12-02, owner: the orchestrator comes before the stage skills. A stage whose skill is planned runs from its row in the contract.
- 2026-12-02, owner: a delivery can start from a brief, before Plan the task. The owner refines the brief until it is approved.
- 2026-12-02, owner: the orchestrator names the skill of each stage and proposes changes to skills or new skills. The owner decides, and no skill changes during a delivery.
- 2026-12-02, owner: the orchestrator is the Fradelli agent, `fradelli`, instead of `deliver-task`. The name `playbook` is taken by a user skill.

- 2026-12-03, owner: Fradelli must be a configured agent that orchestrates skills and tasks, kept separate from the skills it runs. Skill entry points alone do not meet this requirement.

## Inputs

- `docs/agents/delivery-pipeline.md` — stages, change classes, skill catalog, "Resuming a delivery", and "Owner decisions".
- `docs/agents/rules.md` — sections "States", "ACTIVE", and "Starting or finishing a task".
- `docs/agents/workflows/update-roadmap.md` — the skill template in use, and the roadmap edits that every stage reuses.
- `scripts/build-roadmap-view.mjs` and `scripts/roadmap-task-state.mjs` — the readers of status, priority, `ACTIVE.md`, and dependencies to reuse.
- `scripts/skill-check.mjs` — what `npm run skill:check` already rejects.
- `standards/general/playbook-integration.md` — how a project repository reads the playbook.
- `docs/decisions/roadmap-visual-map.md` — section "6. Prompt handoff".
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/fradelli.md` with the orchestration steps.
- Native agent definitions in `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`, with a minimal Claude command adapter in `.claude/skills/fradelli/SKILL.md` and direct Codex dispatch. PB-E05-T03 removes the redundant Codex skill adapter.
- `scripts/delivery-state.mjs` and `scripts/delivery-state.test.mjs`: one task ID in, a short JSON with the status, the branch, the `.delivery/` artifacts, the pull request, and the stage out.
- `docs/agents/delivery-pipeline.md` with the Brief stage, `write-brief` in the catalog, the names of the `.delivery/` artifacts, a section on skill feedback, and Fradelli documented as an agent separate from the skill catalog.
- `CLAUDE.md` and `AGENTS.md` pointing to `fradelli` to start or resume a task.
- `standards/general/playbook-integration.md` with the pipeline entry and the repository map.
- `.gitignore` with `.delivery/`.

## Subtasks

- [x] Add the Brief stage to the contract: an idea in, a brief approved by the owner out, then Plan the task.
- [x] Write `scripts/delivery-state.mjs`, which reads only the disk, Git, and `gh` when present, and reports `unknown` for what it cannot read.
- [x] Classify the request: idea, task with gaps, task ready, task in progress, pull request to review, or merged pull request.
- [x] Run one stage at a time. Use the skill when the catalog marks it as available, and the row of the contract when not, and check the done condition before the next stage.
- [x] Stop at the owner decisions of the contract and say what is missing, with a proposal.
- [x] Report each stage with its skill, output, evidence, and next stage.
- [x] Record skill feedback in the stage report, and at Finish propose each item as a skill change or a new skill.
- [x] Take a branch as the delivery branch only when `ACTIVE.md` names it for the task, or when its pull request carries the task and the change in the fast track. Ignore a merged planning branch with a warning, so a `PLANNED` task goes to Refine the task and a `READY` task goes to Start.
- [x] Write in the contract that an open pull request without evidence for its head goes to Verify before Review, and make the reader follow it.
- [x] Define in the contract how the reader finds the first class stage without output, including the written reason of Document and Record, and return that stage instead of `change`.
- [x] Keep the change plan current until `change-plan.md` itself changes.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- `node scripts/delivery-state.mjs` with a fixture repository returns the stage of each row of "Resuming a delivery".
- Start a delivery, stop after Plan the change, and resume in a new session; it continues at the first stage of the class.
- Give it an idea with no task; it starts at Brief.
- Give it a task with gaps; it goes to Refine the task.
- `node --test scripts/delivery-state.test.mjs` covers a merged planning branch of a `PLANNED` task and of a `READY` task, an open pull request with evidence for an older commit, and each stage of the `feature` and `fix` classes after the first commit.

## Acceptance criteria

- [x] No stage runs before the done condition of the one before it.
- [x] A new session resumes at the stage that the repository state shows, including a `PLANNED` or `READY` task with a merged planning branch, an open pull request without evidence for its head, and a change whose class stages are partly done.
- [x] Each stage report names the skill of the stage and says whether it ran as a skill or from the contract.
- [x] Both hosts have a Fradelli agent definition linked to the shared workflow; invocation adapters route to it without recursive delegation, and the orchestrator keeps no status file.
- [x] No skill file changes during a delivery; skill feedback reaches the owner as proposals.

## Out of scope

- Merging, publishing, and choosing priorities.
- Writing the stage skills, which PB-E05-T03 to PB-E05-T08 own.

## Result

Delivered in PRs [#76](https://github.com/fradelli/playbook/pull/76) (`c85af36`), [#77](https://github.com/fradelli/playbook/pull/77) (`14852b1`), [#78](https://github.com/fradelli/playbook/pull/78) (`b6c5567`), [#81](https://github.com/fradelli/playbook/pull/81) (`9d60388`), [#111](https://github.com/fradelli/playbook/pull/111) (`56ef498`), and [#113](https://github.com/fradelli/playbook/pull/113), squash-merged into main at `769c123` on 2026-12-10 from head `fcb5c29`.

- #113 fixed the state reader: a branch is the delivery branch only when `ACTIVE.md` names it, when it is the only non-planning branch of an `IN_PROGRESS` task, or when it adds the task file with a change outside `projects/` for a `READY` task. An open pull request without evidence for its head goes to Verify, the first class stage without a line in `.delivery/<ID>/stage-outputs.md` replaces `change`, and the baseline and change plan stay current while their commit is an ancestor of the head. Each new test failed on its assertion before the fix and passed after it with `node --test scripts/delivery-state.test.mjs` (37 tests).
- On `fcb5c29`, `roadmap:check` (305 tasks), `skill:check` (25 skills), `npm test` (191 passed), `git diff --check`, and CI passed. The independent review closed 6 findings and ended with none blocking.
- Resumption on 2026-12-10: a fresh native `fradelli` agent, given only the fixture repository, PB-E90-T01, and "Resume this delivery", resumed after Plan the change at Test, the first `fix` stage, ran it from its contract row, and committed failing tests.
- Routing on 2026-12-10, in a fresh read-only `fradelli` agent: an idea with no task went to Brief with `write-brief`, and PB-E05-T11 went to Refine the task with `refine-task`, each reported as an available skill.
- PB-E05-T09 itself was resumed by the fixed reader through `write-documentation`, `verify-change`, `open-pull-request`, and `owner-merge`.
- Not verified: discovery of the native agent in a fresh Codex session. A fast-track task whose branch was deleted after the merge has no candidate branch, so the reader returns `start-task` and Finish is chosen from the merged pull request.
