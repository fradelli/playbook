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
- PRs #76, #77, #78, and #81 merged the agent definitions, the workflow, `scripts/delivery-state.mjs`, and the `.delivery/` rule. A 2026-12-10 check found three routing gaps in the reader, reproduced on the playbook and on fixtures:
  - The merged planning branch `claude/PB-E05-T09-plan-lean-orchestrator` counts as the delivery branch of this `PLANNED` task. The reader returns `finish-task` through PR #76, and `start-task` offline, instead of `refine-task`. Any branch whose name holds `/<ID>-` is taken, and status is read only when no branch exists.
  - With an open pull request, the reader reads only `findings.md`. It returns `review-pull-request` when `evidence.md` names an older commit than the pull request head, where the contract requires Verify.
  - After the first commit of a change, the reader returns the generic stage `change` for every class. Nothing records which class stage already has its output, or where Document and Record write their reason for having none.
  - The reader also marks the change plan `current: false` after any commit, while the contract keeps the plan valid until the plan itself changes.
- On 2026-12-10, a native `fradelli` agent with only the repository path and task ID resumed a fixture delivery stopped after Plan the change. It chose Test through the contract row for the `fix` class and committed failing tests. After that commit the reader returned `change`, and the agent inferred Implement from the class order.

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

- [ ] Add the Brief stage to the contract: an idea in, a brief approved by the owner out, then Plan the task.
- [ ] Write `scripts/delivery-state.mjs`, which reads only the disk, Git, and `gh` when present, and reports `unknown` for what it cannot read.
- [ ] Classify the request: idea, task with gaps, task ready, task in progress, pull request to review, or merged pull request.
- [ ] Run one stage at a time. Use the skill when the catalog marks it as available, and the row of the contract when not, and check the done condition before the next stage.
- [ ] Stop at the owner decisions of the contract and say what is missing, with a proposal.
- [ ] Report each stage with its skill, output, evidence, and next stage.
- [ ] Record skill feedback in the stage report, and at Finish propose each item as a skill change or a new skill.
- [ ] Take a branch as the delivery branch only when the task is `READY` or `IN_PROGRESS`, or when its pull request carries the task and the change in the fast track. Route any other status to Refine the task, and name the ignored branch in a warning.
- [ ] With an open pull request, route to Verify when `evidence.md` is missing or names a commit other than the head.
- [ ] Define and document how the reader finds the first class stage without output, including the written reason of Document and Record, and return that stage instead of `change`.
- [ ] Keep the change plan current until `change-plan.md` itself changes.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- `node scripts/delivery-state.mjs` with a fixture repository returns the stage of each row of "Resuming a delivery".
- Start a delivery, stop after Plan the change, and resume in a new session; it continues at the first stage of the class.
- Give it an idea with no task; it starts at Brief.
- Give it a task with gaps; it goes to Refine the task.
- `node --test scripts/delivery-state.test.mjs` covers a merged planning branch of a `PLANNED` task, an open pull request with evidence for an older commit, and each stage of the `feature` and `fix` classes after the first commit.

## Acceptance criteria

- [ ] No stage runs before the done condition of the one before it.
- [ ] A new session resumes at the stage that the repository state shows, including a `PLANNED` task with a merged planning branch, an open pull request without evidence for its head, and a change whose class stages are partly done.
- [ ] Each stage report names the skill of the stage and says whether it ran as a skill or from the contract.
- [ ] Both hosts have a Fradelli agent definition linked to the shared workflow; invocation adapters route to it without recursive delegation, and the orchestrator keeps no status file.
- [ ] No skill file changes during a delivery; skill feedback reaches the owner as proposals.

## Out of scope

- Merging, publishing, and choosing priorities.
- Writing the stage skills, which PB-E05-T03 to PB-E05-T08 own.

## Result

Not started.
