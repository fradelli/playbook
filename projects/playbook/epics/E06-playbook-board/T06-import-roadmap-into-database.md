---
id: PB-E06-T06
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T02]
---

# Add the work item tables and the roadmap importer

## Objective

One command copies the whole Markdown roadmap to the database and proves that nothing was lost.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Data model" and "Import".
- `scripts/build-roadmap-view.mjs` — `buildRoadmapData()`, the source of the import.
- `scripts/roadmap-operations.mjs` — the fields and values of a condition.

## Deliverables

- The work tables and their migration.
- A script that writes the roadmap data to a JSON file.
- An `import-roadmap` command that reads the file, with a trial mode that saves nothing.
- A comparison report.

## Subtasks

- [x] Create the tables with their constraints.
- [x] Split each task into fields, checklist items, and description.
- [x] Keep the original Markdown in `item_source`.
- [x] Compare the database with the source by ID, status, priority, dependency, checkbox, and condition.
- [x] List the data that breaks a server rule, without changing it.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Import the current `main`, and compare the counts and every field with the source; no difference is unexplained.
- Run the import twice; the second run creates no row.

## Acceptance criteria

- [x] Every epic and task ID of the source exists once in the database.
- [x] Joining the imported parts of a task gives back every line of text in its file.
- [x] A failed import leaves the database as it was.
- [x] The report names each epic whose status differs from the one computed from its tasks.

## Out of scope

- Fixing the listed data; the owner decides after reading the report.

## Result

Delivered in PR #195 (`e8c88e0`). `scripts/export-roadmap.mjs` writes the roadmap to a file, and `import-roadmap` copies it to the database; `board/README.md` explains both.

- **Import of `5056f25`:** 51 epics, 448 tasks, 472 dependencies, 27 conditions, and 3,603 checkboxes, with 0 differences. The second import created 0 rows.
- **Epics with another status:** DS-E00, DS-E02, DS-E04, KZ-E00, KZ-E06, KZ-E07, KZ-E09, KZ-E11, and KZ-E12 become `IN_PROGRESS`; SU-E00 becomes `DONE`.
- **Other data that breaks a rule:** KZ-E06-T14 and DS-E02-T13 are `BLOCKED` without a pending condition; KZ-E15-T04 started with a condition of unknown state; DS-E00-T03 is `DONE` without a result or with an open condition.
- **Warning only:** DS-E01-T07, DS-E04-T03, PB-E05-T08, and SU-E02-T01 are `DONE` with an unchecked criterion.
- **Left to other tasks:** PB-E06-T09 creates `item_event`, and PB-E06-T11 creates `comment`.
- **Review:** no independent review ran.
