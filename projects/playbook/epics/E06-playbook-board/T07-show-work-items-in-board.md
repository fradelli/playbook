---
id: PB-E06-T07
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T04, PB-E06-T06]
---

# Add the read-only work pages to the board

## Objective

A user can find and read any epic, story, or task in the board as completely as in the viewer.

## Inputs

- `docs/decisions/playbook-board.md` — section "Pages".
- `viewer/src/pages/Home.tsx`, `Kanban.tsx`, `Projects.tsx`, `Epic.tsx`, `Task.tsx`, and `Graph.tsx` — the current behavior.
- `scripts/roadmap-task-prompt.mjs` — the prompt of each task, and when each one applies.
- `scripts/roadmap-task-state.mjs` and `scripts/roadmap-home.mjs` — what can start, what waits, and the order.

## Deliverables

- Read operations for lists, items, and Home.
- The pages Home, Board, Backlog, and Item, with the dependencies inside Item.

## Subtasks

- [ ] Move the "can start" and "waits for" calculations to the API, with tests.
- [ ] Move the task prompt to the API, and add the button that copies it.
- [ ] Add filters by project, status, priority, type, assignee, and text.
- [ ] Keep the filters and the open item in the address.
- [ ] Limit the finished items that a list loads.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the "can start" list of the board with the viewer for the same commit; they match.
- A browser test opens each page by its direct link, at 390 px and 1280 px.
- Measure the Board and Backlog with the full import, and record the time.

## Acceptance criteria

- [ ] A search by an old ID such as `KZ-E06-T36` opens the item.
- [ ] Item shows dependencies and dependents, with their status.
- [ ] The copied prompt of a task matches the one of the viewer for the same commit.
- [ ] Home lists the same tasks that can start as the viewer.
- [ ] The first Board load with the full import takes less than 2 seconds on the local stack.

## Out of scope

- Changing data: PB-E06-T09 to PB-E06-T11.
- The Matrix, Map, and Graph pages, which the owner removed.

## Result

Not started.
