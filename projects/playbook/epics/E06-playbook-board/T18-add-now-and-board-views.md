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

- [ ] Show in Now what needs the user, what is in progress, what can start, and which open tasks release the most others.
- [ ] Show in Board one column for each status, with Planned collapsed and only recent Done tasks.
- [ ] Keep the filters and the open item when the view changes.
- [ ] Say in each empty section what its emptiness means.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the sections of Now with the viewer Home for the same commit.
- A browser test changes the view with a filter and an open item, at 390 px and 1280 px, and uses both views by keyboard.
- Measure the Board with the full import, and record the time.

## Acceptance criteria

- [ ] Now lists the same tasks in progress and the same tasks that can start as the viewer Home.
- [ ] Now orders the tasks that hold others by how many wait for them.
- [ ] Changing the view keeps the project, the filters, and the open item.
- [ ] The collapsed Planned column shows its count, and opens by mouse and by keyboard.
- [ ] The first Board load with the full import takes less than 2 seconds on the local stack.

## Out of scope

- Moving tasks: PB-E06-T09.

## Result

Not started.
