---
id: PB-E06-T12
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T11]
---

# Add live updates to open board pages

## Objective

A user sees the changes of other users on an open page, without reloading it or losing typed text.

## Inputs

- `docs/decisions/playbook-board.md` — section "Several users at the same time".
- `viewer/src/data/live.ts` and `viewer/public/live.js` — the current reconnection behavior.

## Deliverables

- An event stream that sends IDs and versions only after the commit.
- Live refresh on the four views of Work and on Item.

## Subtasks

- [ ] Send events only to open sessions, and close the stream when the session ends.
- [ ] Reload what is shown after a reconnection.
- [ ] Keep typed text when another user changes the item, and show a notice.
- [ ] Set the proxy so that it does not hold the stream.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A browser test with two sessions moves a task in one and reads it in the other.
- Stop the network of one session, change a task in the other, and reconnect; both pages match.

## Acceptance criteria

- [ ] A change appears in another open page within 2 seconds on the local stack.
- [ ] After a reconnection, the page shows the current data.
- [ ] A form with typed text keeps it when the item changes.
- [ ] A signed-out session receives no event.

## Out of scope

- Two users typing in the same text.

## Result

Not started.
