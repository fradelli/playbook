---
id: PB-E05-T06
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T05]
---

# Create the skills that write tests and documentation

## Objective

Tests prove each behavior that a change adds, and documents describe the final state.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/INVENTORY.md` — rows TA-53 and those of the documentation standard.
- `standards/general/writing.md` — section "Documents".
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/write-tests.md`, with entry points in `.claude/skills/write-tests/SKILL.md` and `.agents/skills/write-tests/SKILL.md`.
- `docs/agents/workflows/write-documentation.md`, with entry points in `.claude/skills/write-documentation/SKILL.md` and `.agents/skills/write-documentation/SKILL.md`.

## Subtasks

- [x] `write-tests`: choose the lowest level that proves the behavior, cover the failure paths, and use fictitious data.
- [x] `write-tests`: confirm that each new test fails without the change.
- [x] `write-tests`: let each stack add its own section.
- [x] `write-documentation`: find the document that owns the fact, update it, and link from the others.
- [x] `write-documentation`: describe the final diff, not the steps that led to it.
- [x] `write-documentation`: place comments last, after name, test, and check.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run both skills on one change in a project repository and record the test that failed before it in `Result`.

## Acceptance criteria

- [x] `write-tests` requires proof that a new test fails without the change.
- [x] `write-documentation` creates no second owner for a fact.
- [x] The order name, test, check, comment is in `write-documentation`.

## Result

Delivered in [PR #112](https://github.com/fradelli/playbook/pull/112), squash-merged into main at `3f6e7e4` on 2026-12-10 from head `de982e4`.

- `docs/agents/workflows/write-tests.md` and `docs/agents/workflows/write-documentation.md`, both entry points each, and their `available` catalog rows. `write-tests` has a `### Stack sections` slot for PB-E05-T11 and PB-E05-T13.
- Kaizen demonstration on a disposable local branch from `origin/developer` `a9838d4`:
  - Refactor: the warm-up rule of the workout summary moved from JSX into `summarizeWorkoutSets`. With the guard planted out, the test failed with `AssertionError: expected 2 to be 1`; restored, it passed 4/4.
  - Fix: on test commit `6e94e7c`, `expected { date: '2026-10-27', …(1) } to be null` failed; fix commit `7b43238` passed 8/8 with the same command.
  - `write-documentation` changed no owner document and recorded the reason.
- `roadmap:check` (305 tasks), `skill:check` (25 skills), `npm test` (181 passed), and `git diff --check` passed; CI passed on `de982e4`. The independent review closed 8 findings and ended with none open.
