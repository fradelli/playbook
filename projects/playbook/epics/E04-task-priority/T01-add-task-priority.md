---
id: PB-E04-T01
epic: PB-E04
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add priority levels to roadmap tasks

## Objective

Give every open task a priority level, kept in one place and validated by `roadmap:check`.

## Context

- Status lives only in each project `README.md`; priority is planning data of the same kind.
- The roadmap check parses the tasks table in `scripts/roadmap-check.mjs`, and the viewer parses it again in `scripts/build-roadmap-view.mjs`.

## Decisions

- 2026-11-28, owner: KZ-E14 and SU-E01 are top priority.
- Proposal to confirm when the task starts: four levels, `P0` (owner priority that reorders work) to `P3` (backlog), in a `Priority` column of each project tasks table, between `Status` and `Task`; `DONE` and `CANCELLED` tasks show `—`.

## Inputs

- `CLAUDE.md` — sections "Project index", "ACTIVE", and "Validation".
- `scripts/roadmap-check.mjs` and `scripts/roadmap-check.test.mjs` — table parsing and rules.
- `scripts/build-roadmap-view.mjs` — table parsing that must accept the new column.
- `projects/design-system/README.md`, `projects/kaizen/README.md`, `projects/suna/README.md`, and `projects/playbook/README.md` — the tasks tables.
- `.claude/skills/update-roadmap/SKILL.md` — the question rounds, which must ask for a priority on new tasks.

## Deliverables

- The priority model and its rules in `CLAUDE.md`, including how `ACTIVE.md` picks the next candidate.
- A priority for every open task in the four project indexes.
- `roadmap:check` rules and tests for the priority values.
- A priority question in `.claude/skills/update-roadmap/SKILL.md`.

## Subtasks

- [ ] Confirm the model with the owner and record it in `Decisions`.
- [ ] Update `CLAUDE.md` and the update-roadmap skill.
- [ ] Update both parsers and add tests for missing and invalid priorities.
- [ ] Set the priority of every open task with the owner, with `P0` for KZ-E14 and SU-E01 tasks.
- [ ] Run `npm run roadmap:check` and `npm test`.

## Validation

- `npm run roadmap:check` and `npm test` pass.
- A test fails the check for an open task without a priority and for an unknown value.
- `npm run roadmap:view` still builds.

## Acceptance criteria

- [ ] Every open task in the four project indexes has a valid priority.
- [ ] `roadmap:check` fails on a missing or unknown priority of an open task.
- [ ] `CLAUDE.md` states how priority picks the next candidate in `ACTIVE.md`.
- [ ] Every open KZ-E14 and SU-E01 task has the top priority.

## Out of scope

- Showing priority in the viewer; PB-E04-T02 does it.

## Result

Not started.
