---
id: PB-E04-T02
epic: PB-E04
project: playbook
repository: fradelli/playbook
depends_on: [PB-E04-T01]
---

# Show task priority in the roadmap viewer

## Objective

Make the top priority tasks stand out in the roadmap viewer and let the reader order tasks by priority.

## Inputs

- `scripts/build-roadmap-view.mjs` and `scripts/build-roadmap-view.test.mjs` — viewer data and rendering.
- `CLAUDE.md` — the priority model from PB-E04-T01.

## Expected behavior

- A top priority task shows a badge next to its ID wherever it appears.
- Other levels show a quieter label.
- Within each status, tasks are ordered by priority, then by ID.

## Deliverables

- Priority in the viewer data, a badge for the top level, labels for the others, and ordering by priority.
- Tests for the parsed priority and the ordering.

## Subtasks

- [x] Carry the priority into the viewer data.
- [x] Render the badge and the labels.
- [x] Order tasks by priority within each status.
- [x] Add tests and run `npm test`.

## Validation

- `npm test` passes.
- `npm run roadmap:view` shows the top priority badge on KZ-E14 and SU-E01 tasks.

## Acceptance criteria

- [x] Every top priority task shows the badge in the viewer.
- [x] Within a status, a higher priority task appears before a lower one.

## Result

- `scripts/build-roadmap-view.mjs` carries `priority` (`P0` to `P3`, or `null` when finished) on each task and orders `data.tasks` by priority, then by ID. Every list the page filters by status keeps that order. The epic previous and next links stay in ID order.
- `viewer/app.js` shows a solid `P0` badge next to the task chip everywhere a chip appears (overview, matrix, epic, task, and dependency lists). `P1` to `P3` show a muted label in task rows, kanban cards, and the task header.
- Local viewer, Kaizen filter: `KZ-E14-T01` is first in the Ready column of wave 1 with the `P0` badge. Seven `P0` badges show and the console has no errors.
- In the kanban, the order applies within each lane (epic or wave), because lanes group the column first.
- `npm test` passes with 51 tests, and `npm run roadmap:check` passes.
