---
id: PB-E06-T23
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T21]
---

# Define the new epics, stories, and tasks of the design system

## Objective

Every item of the design system has an approved place, title, and ID for the board.

## Context

On 2026-12-28 the owner asked to redo the epics and tasks, finished ones included, project by project. PB-E06-T21 settles the format.

## Inputs

- `docs/decisions/playbook-board.md` — section "Reorganization".
- `projects/design-system/README.md` and `projects/design-system/epics/` — the current items.
- `standards/general/writing.md` — section "Stories and tasks".
- `board/docs/conversion.md` — the format of the file, from PB-E06-T20.

## Deliverables

- `board/conversion/design-system.json`.

## Subtasks

- [ ] Show the owner the current and the proposed epics, and wait for the approval.
- [ ] Show the proposed stories and tasks of each epic, with what is joined or split and why.
- [ ] Ask the owner about each missing fact, instead of inventing it.
- [ ] Import with the file, and let the owner review the result in the List view.

## Validation

- The import with the file finishes without an error, and lists no item of the design system without a row.
- `npm run roadmap:check` and `npm test` pass.

## Acceptance criteria

- [ ] Every item of the design system has a new ID.
- [ ] The text and result of each `DONE` item are the same as in the Markdown.
- [ ] Every open item follows rules W-1 to W-12.
- [ ] The owner approved the epics and the items in the pull request.

## Out of scope

- Changing the Markdown of the roadmap.

## Result

Not started.
