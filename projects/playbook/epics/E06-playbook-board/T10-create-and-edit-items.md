---
id: PB-E06-T10
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T09, PB-E06-T19]
---

# Add the creation and editing of epics, stories, and tasks

## Objective

A member can create an epic, a story, or a task and edit its text in the board.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Data model" and "Rules the server keeps".
- `templates/TASK-TEMPLATE.md` and `templates/EPIC-TEMPLATE.md` — the starting text. PB-E02-T18 delivers `templates/STORY-TEMPLATE.md`.
- `standards/general/writing.md` — the task rules, and the story rules that PB-E02-T18 delivers.
- `standards/frontend/react-hook-form.md`.

## Deliverables

- Operations that create, edit, move to another parent, and archive an item.
- The forms, with the template of each type.
- Editable subtasks and criteria.
- The area and phase of an epic, and the phases of a project.

## Subtasks

- [ ] Take the number from the project counter in the creation transaction.
- [ ] Apply rules 1, 2, and 10.
- [ ] Show both versions on a conflict, and keep the typed text.
- [ ] Keep an unsaved draft in the browser, and remove it after saving or signing out.
- [ ] Clean the HTML of rendered Markdown.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A test creates 50 items at the same time in one project; every ID is different.
- A test stores a script in each text field; the page shows it as text.

## Acceptance criteria

- [ ] A new task of Kaizen receives an ID such as `KZ-1`.
- [ ] Changing the parent keeps the ID.
- [ ] A conflict never discards the typed text.
- [ ] An archived item leaves the lists and still opens by its link.
- [ ] A story lists its tasks, and a task shows its story.

## Out of scope

- Dependencies, conditions, and comments: PB-E06-T11.

## Result

Not started.
