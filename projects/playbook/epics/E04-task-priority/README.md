# PB-E04 — Task priority

## Expected outcome

Every open task carries a priority level that `roadmap:check` validates and the roadmap viewer shows, so a priority that reorders work is visible at a glance.

## Context

- 2026-11-28, owner: the roadmap needs priorities; a priority task that changes a lot, such as [KZ-E14](../../../kaizen/epics/E14-progressive-web-app/README.md), must stand out with a badge, or every task must have a level.
- Today the order of work lives only in `depends_on` and in the next candidate of each `ACTIVE.md`.

## Scope

- The priority model, its place in the roadmap files, and its rules in `CLAUDE.md`.
- Validation in `roadmap:check`.
- A priority badge and ordering in the roadmap viewer.

## Out of scope

- Changing statuses or dependencies of existing tasks.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [PB-E04-T01](T01-add-task-priority.md) | — | Every open task has a priority that `roadmap:check` validates |
| [PB-E04-T02](T02-show-priority-in-viewer.md) | PB-E04-T01 | The roadmap viewer shows a badge for the top priority and orders tasks by priority |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] KZ-E14 and SU-E01 tasks show the top priority badge in the roadmap viewer.
