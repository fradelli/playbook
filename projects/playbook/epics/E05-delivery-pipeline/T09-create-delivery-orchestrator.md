---
id: PB-E05-T09
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T03, PB-E05-T05, PB-E05-T06, PB-E05-T07, PB-E05-T08]
---

# Create the delivery orchestrator

## Objective

One command takes a task through every stage in order, and resumes from the stage where it stopped.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/workflows/` — the stage skills.
- `docs/decisions/roadmap-visual-map.md` — section "6. Prompt handoff".
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/deliver-task.md` with the orchestration steps.
- Entry points in `.claude/skills/deliver-task/SKILL.md` and `.agents/skills/deliver-task/SKILL.md`.
- `standards/general/playbook-integration.md` with the pipeline entry and the repository map.

## Subtasks

- [ ] Classify the request: new idea, task with gaps, task ready, task in progress, or review.
- [ ] Run one stage at a time, and check its done condition before the next.
- [ ] Find the current stage from Git, the pull request, and `ACTIVE.md`.
- [ ] Stop at the owner decisions and say what is missing.
- [ ] Report each stage with its output and evidence.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Start a delivery, stop after `plan-change`, and resume in a new session; it continues at `implement-change`.
- Give it a task with gaps; it goes to `refine-task`.

## Acceptance criteria

- [ ] No stage runs before the done condition of the one before it.
- [ ] A new session resumes at the stage that the repository state shows.
- [ ] The orchestrator keeps no status file.
- [ ] A documentation-only task skips the stages the contract lists.

## Out of scope

- Merging, publishing, and choosing priorities.

## Result

Not started.
