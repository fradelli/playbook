---
id: PB-E06-T11
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T10]
---

# Add dependencies, conditions, and comments to the board

## Objective

A member can record what a task depends on, what blocks it, and comments about it.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Data model" and "Rules the server keeps".
- `scripts/roadmap-operations.mjs` — the current condition fields.

## Deliverables

- Operations and forms for links, conditions, and comments, each recorded in the history.

## Subtasks

- [ ] Add and remove links, and refuse cycles under a lock.
- [ ] Add and resolve conditions, with evidence.
- [ ] Add, edit, and delete comments; only the author or an administrator changes one.
- [ ] Show on each blocked card what is missing.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A test adds the two halves of a cycle at the same time; one is refused.
- A test resolves the last start condition; the task becomes one that can start.

## Acceptance criteria

- [ ] A dependency that would close a cycle is refused, with its path.
- [ ] A blocked task shows the reason, the action, and who acts.
- [ ] A deleted comment shows that it was deleted, without its text.
- [ ] A `reader` cannot comment.

## Out of scope

- Mentions, notifications, and attachments.

## Result

Not started.
