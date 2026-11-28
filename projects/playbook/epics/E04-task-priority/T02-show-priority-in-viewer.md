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

- [ ] Carry the priority into the viewer data.
- [ ] Render the badge and the labels.
- [ ] Order tasks by priority within each status.
- [ ] Add tests and run `npm test`.

## Validation

- `npm test` passes.
- `npm run roadmap:view` shows the top priority badge on KZ-E14 and SU-E01 tasks.

## Acceptance criteria

- [ ] Every top priority task shows the badge in the viewer.
- [ ] Within a status, a higher priority task appears before a lower one.

## Result

Not started.
