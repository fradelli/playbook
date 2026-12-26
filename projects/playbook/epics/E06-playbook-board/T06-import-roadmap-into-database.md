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

- [ ] Create the tables with their constraints.
- [ ] Split each task into fields, checklist items, and description.
- [ ] Keep the original Markdown in `item_source`.
- [ ] Compare the database with the source by ID, status, priority, dependency, checkbox, and condition.
- [ ] List the data that breaks a server rule, without changing it.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Import the current `main`, and compare the counts and every field with the source; no difference is unexplained.
- Run the import twice; the second run creates no row.

## Acceptance criteria

- [ ] Every epic and task ID of the source exists once in the database.
- [ ] Joining the imported parts of a task gives back every line of text in its file.
- [ ] A failed import leaves the database as it was.
- [ ] The report names each epic whose status differs from the one computed from its tasks.

## Out of scope

- Fixing the listed data; the owner decides after reading the report.

## Result

Not started.
