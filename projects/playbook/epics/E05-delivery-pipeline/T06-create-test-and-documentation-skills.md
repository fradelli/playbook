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

- [ ] `write-tests`: choose the lowest level that proves the behavior, cover the failure paths, and use fictitious data.
- [ ] `write-tests`: confirm that each new test fails without the change.
- [ ] `write-tests`: let each stack add its own section.
- [ ] `write-documentation`: find the document that owns the fact, update it, and link from the others.
- [ ] `write-documentation`: describe the final diff, not the steps that led to it.
- [ ] `write-documentation`: place comments last, after name, test, and check.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run both skills on one change in a project repository and record the test that failed before it in `Result`.

## Acceptance criteria

- [ ] `write-tests` requires proof that a new test fails without the change.
- [ ] `write-documentation` creates no second owner for a fact.
- [ ] The order name, test, check, comment is in `write-documentation`.

## Result

Not started.
