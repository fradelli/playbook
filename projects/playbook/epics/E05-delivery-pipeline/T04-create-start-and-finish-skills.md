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

- [x] `map-repository`: write the map from facts read in the repository, and never read a secret file.
- [x] `start-task`: confirm `READY`, dependencies, and shared files; create the worktree and branch; run the baseline gates before any edit; record the start.
- [x] `start-task`: hand a task with gaps to `refine-task` instead of starting it.
- [x] `finish-task`: after the merge, check only proven items, write `Result`, update status and `ACTIVE.md`, and remove the worktree.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run `start-task` on a task that is not `READY`; it stops and changes no file.
- Run `map-repository` on one repository and check the map with `skill:check`.

## Acceptance criteria

- [x] `start-task` creates no branch for a task with an open dependency.
- [x] `start-task` records the baseline result before the first edit.
- [x] `finish-task` changes the status only after the pull request is merged.
- [x] `map-repository` produces a map that passes `skill:check`.

## Out of scope

- Writing to application code.

## Result

Done. PR #92 merged on 2026-12-03 (`e6139d5`); CI passed, and `npm run roadmap:check` (283 tasks), `npm run skill:check` (10 skills), `npm test` (177 tests), and the whitespace check passed.

- `map-repository`, `start-task`, and `finish-task` each have one workflow in `docs/agents/workflows/` and Claude and Codex entry points; `.gitignore` holds `.delivery/`.
- Map probe: a map produced in an isolated worktree passed the check of the map and its repository, with 13 cited sections verified.
- Refusal probes: an open dependency blocked `start-task`, and a missing merged pull request blocked `finish-task`; roadmap file hashes and Git refs matched before and after.
- Start probe: the worktree started clean at the verified remote base, all four baseline gates passed, and the baseline was recorded before the roadmap status changed.
- Finish probe: a merged planning pull request and a merged implementation pull request with the same task ID were told apart by their changes.
