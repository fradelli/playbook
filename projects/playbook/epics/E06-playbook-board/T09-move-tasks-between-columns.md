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
- Dragging and a keyboard menu on the Board view, and the same actions on Item.

## Subtasks

- [ ] Apply rules 3 to 8 in the API.
- [ ] Check the version of every write, and answer 409 when it is old.
- [ ] Show the reason when a move is refused, and return the card to its column.
- [ ] Ask for the reason and action when a task enters `BLOCKED`, and for the result when it enters `DONE`.
- [ ] Show the history on Item.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Tests cover every allowed and refused move, and two writes at the same time on one task.
- A browser test moves a task with the mouse and with the keyboard, and reloads.

## Acceptance criteria

- [ ] A moved task is in the new column after a reload.
- [ ] Of two users who move the same task from the same version, one succeeds and the other sees a conflict.
- [ ] A refused move shows which rule stopped it.
- [ ] Every move can be made by keyboard.
- [ ] The history shows who changed what, and when.

## Out of scope

- Creating items: PB-E06-T10.
- Live updates: PB-E06-T12.

## Result

Not started.
