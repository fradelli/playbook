---
id: PB-E06-T07
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T04, PB-E06-T06]
---

# Add the Work page with its list and items to the board

## Objective

A user can find and read any epic, story, or task in the board as completely as in the viewer.

## Inputs

- `docs/decisions/playbook-board.md` — section "Pages".
- `viewer/src/pages/Home.tsx`, `Projects.tsx`, `Epic.tsx`, `Task.tsx`, and `Graph.tsx` — the current behavior.
- `scripts/roadmap-task-prompt.mjs` — the prompt of each task, and when each one applies.
- `scripts/roadmap-task-state.mjs` and `scripts/roadmap-home.mjs` — what can start, what waits, and the order.

## Deliverables

- Read operations for lists and items.
- The Work page, with its filters and the List view.
- Item, as a panel over Work and as a page, with its dependencies as a list and as a drawing.

## Subtasks

- [x] Move the "can start" and "waits for" calculations to the API, with tests.
- [x] Move the task prompt to the API, and add the button that copies it.
- [x] Add filters by project, status, priority, type, assignee, and text.
- [x] Add a filter for tasks that can start, and one for `PLANNED` tasks without an open dependency.
- [x] Group the list by epic with its progress, by status, or by project.
- [x] Keep the view, the filters, and the open item in the address.
- [x] Draw the dependencies of an item over one to six levels.
- [x] Limit the finished items that a list loads.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the "can start" list of the board with the viewer for the same commit; they match.
- A browser test opens Work and Item by their direct links, at 390 px and 1280 px, and uses them by keyboard.
- Measure the List with the full import, and record the time.

## Acceptance criteria

- [x] A search by an old ID such as `KZ-E06-T36` opens the item.
- [x] Item shows dependencies and dependents with their status, and draws them over the chosen levels.
- [x] The copied prompt of a task matches the one of the viewer for the same commit.
- [x] The filter for tasks that can start lists the same tasks as the viewer.
- [x] The first List load with the full import takes less than 2 seconds on the local stack.

## Out of scope

- Changing data: PB-E06-T09 to PB-E06-T11.
- The views Now and Board: PB-E06-T18. The view Map: PB-E06-T19.
- The Matrix page, which the owner removed.

## Result

Implemented, and waiting for the merge.

- The API lists items, reads one, and reads the ones around it. `WorkMap` holds the rules of what can start and what waits. The Work page has the filters and the List view. Item opens over the list and as a page.
- Compared with the viewer at `f7aca68`: the same 28 tasks can start, and the 460 prompts are equal, except for the date of the snapshot, which the board does not have.
- The first List load with the full import took between 0.4 and 1.2 seconds in local runs, and the API answered in about 30 milliseconds.
- 61 unit, 100 integration, and 26 browser tests passed. The browser tests cover 390 px and 1280 px, direct links, and the keyboard. At 200% text size, neither page scrolls sideways.
- The import now keeps the order of dependencies and conditions. A database imported before this change needs a new, empty one to have that order.
- The address has no view yet, because List is the only one. PB-E06-T18 adds it.
- Not tested: a screen reader. No independent review ran.
