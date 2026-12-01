---
id: PB-E05-T04
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T02]
---

# Create the skills that map a repository, start a task, and finish it

## Objective

Every delivery opens with a known baseline and closes with proven results in the roadmap.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/rules.md` — sections "ACTIVE" and "Starting or finishing a task".
- `docs/agents/workflows/update-roadmap.md` — status changes.
- `standards/general/playbook-integration.md` — section "Status changes from another repository".
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/map-repository.md`, with entry points in `.claude/skills/map-repository/SKILL.md` and `.agents/skills/map-repository/SKILL.md`.
- `docs/agents/workflows/start-task.md`, with entry points in `.claude/skills/start-task/SKILL.md` and `.agents/skills/start-task/SKILL.md`.
- `docs/agents/workflows/finish-task.md`, with entry points in `.claude/skills/finish-task/SKILL.md` and `.agents/skills/finish-task/SKILL.md`.

- `.gitignore` with `.delivery/`.

## Subtasks

- [ ] `map-repository`: write the map from facts read in the repository, and never read a secret file.
- [ ] `start-task`: confirm `READY`, dependencies, and shared files; create the worktree and branch; run the baseline gates before any edit; record the start.
- [ ] `start-task`: hand a task with gaps to `refine-task` instead of starting it.
- [ ] `finish-task`: after the merge, check only proven items, write `Result`, update status and `ACTIVE.md`, and remove the worktree.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run `start-task` on a task that is not `READY`; it stops and changes no file.
- Run `map-repository` on one repository and check the map with `skill:check`.

## Acceptance criteria

- [ ] `start-task` creates no branch for a task with an open dependency.
- [ ] `start-task` records the baseline result before the first edit.
- [ ] `finish-task` changes the status only after the pull request is merged.
- [ ] `map-repository` produces a map that passes `skill:check`.

## Out of scope

- Writing to application code.

## Result

Not started.
