---
id: PB-E06-T18
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T07]
---

# Add the Now and Board views to the Work page

## Objective

A user sees what to do next and where each task is, without leaving the Work page.

## Inputs

- `docs/decisions/playbook-board.md` — section "Pages".
- `viewer/src/pages/Home.tsx` and `Kanban.tsx` — the current behavior.
- `scripts/roadmap-home.mjs` — the tasks of each Home section and their order.

## Deliverables

- The Now view, which Work opens first.
- The Board view, read-only.

## Subtasks

- [x] Show in Now what needs the user, what is in progress, what can start, and which open tasks release the most others.
- [x] Show in Board one column for each status, with Planned collapsed and only recent Done tasks.
- [x] Keep the filters and the open item when the view changes.
- [x] Say in each empty section what its emptiness means.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the sections of Now with the viewer Home for the same commit.
- A browser test changes the view with a filter and an open item, at 390 px and 1280 px, and uses both views by keyboard.
- Measure the Board with the full import, and record the time.

## Acceptance criteria

- [x] Now lists the same tasks in progress and the same tasks that can start as the viewer Home.
- [x] Now orders the tasks that hold others by how many wait for them.
- [x] Changing the view keeps the project, the filters, and the open item.
- [x] The collapsed Planned column shows its count, and opens by mouse and by keyboard.
- [x] The first Board load with the full import takes less than 2 seconds on the local stack.

## Out of scope

- Moving tasks: PB-E06-T09.

## Result

Implemented, and waiting for the merge.

- Work opens on Now, with four parts: what needs the owner, what is in progress, what can start, and what holds others. Board has one column for each status, read-only. The filters start closed on a phone.
- Compared with the viewer at `df64382`: the same 5 tasks in progress, the same 28 that can start, the same 115 that hold others with the same counts, and the same number of tasks in each of the five columns.
- The first load with the full import took less than 0.8 seconds for Now and for Board in local runs.
- 61 unit, 110 integration, and 32 browser tests passed. At 200% text size, neither view scrolls the page sideways.
- "Needs the owner" is empty with the current data, as in the viewer: no open condition names who acts.
- An imported task has no end date, so Done shows the highest numbers first among them.
- The open item covers the page, so the user closes it to change the view. The address of each view keeps it.
- Not tested: a screen reader. No independent review ran.
