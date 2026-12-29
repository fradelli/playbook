---
id: PB-E06-T09
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T18]
---

# Add status, priority, and order changes to the board

## Objective

A member can move a task between columns and change its priority or order, and the change stays saved.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Rules the server keeps" and "Several users at the same time".
- `docs/agents/rules.md` — sections "States" and "Priority".

## Deliverables

- Operations that change status, priority, order, assignee, branch, and next action.
- An `item_event` for each change.
- Dragging to any place of a column with mouse, touch, and keyboard, a menu on each card of the Board view, and the same actions on Item.
- A shared standard for drag and drop.

## Subtasks

- [x] Apply rules 3 to 8 in the API.
- [x] Check the version of every write, and answer 409 when it is old.
- [x] Show the reason when a move is refused, and return the card to its column.
- [x] Ask for the reason and action when a task enters `BLOCKED`, and for the result when it enters `DONE`.
- [x] Drag with the library and gestures of the Kaizen schedule, and show the place before the drop.
- [x] Show the history on Item.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Tests cover every allowed and refused move, and two writes at the same time on one task.
- Browser tests move a task to the top, the middle, and the end of a column with the mouse, with touch, and with the keyboard, and reload.

## Acceptance criteria

- [x] A moved task is in the column and in the place where the person dropped it after a reload.
- [x] Of two users who move the same task from the same version, one succeeds and the other sees a conflict.
- [x] A refused move shows which rule stopped it.
- [x] Every move can be made by keyboard.
- [x] The history shows who changed what, and when.

## Out of scope

- Creating items: PB-E06-T10.
- Live updates: PB-E06-T12.

## Result

Implemented, and waiting for the merge.

- A member changes the status, priority, order, assignee, branch, and next action. The Board view has dragging and a menu on each card, and Item has the same changes in fields.
- A card goes to any place of an open column. The outline shows the place before the drop, and the priority when the place changes it.
- Dragging uses `@dnd-kit/react` with the gestures of the Kaizen schedule. `standards/frontend/drag-and-drop.md` keeps them for every project.
- A closed Planned column opens under a held card. After a move, the board opens the column, scrolls to the card, and marks it for four seconds.
- The server applies rules 3 to 8. A refusal says which rule stopped the change and which items cause it, and the card stays in its column.
- An old version receives 409. The page says what the item is now, and a form keeps the typed text.
- `item_event` keeps who changed what and when. The running API can add to it, and cannot edit or delete it.
- The Board and List views now sort by priority and then by position, also between projects, as rule 8 says.
- 61 unit, 121 integration, 72 web, and 48 browser tests passed.
- A task blocked in the board returns to Ready or In progress only after its condition is resolved, and PB-E06-T11 adds that. Until then it can go to Planned or Cancelled.
- The board lets a member start a planned task directly when no rule stops it. Only the owner's rule in `docs/agents/rules.md` asks for `READY` first.
- An import still overwrites what changed in the board.
- Not tested: a screen reader, and dragging on a real phone. A browser with simulated touch passed. No independent review ran.
