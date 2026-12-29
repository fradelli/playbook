---
id: PB-E06-T19
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T18]
---

# Add the Map view to the Work page

## Objective

A user sees the epics of a project by area and phase in the board, as in the viewer.

## Context

On 2026-12-28 the owner chose to keep the Map. Only Kaizen has `Phases` and `Map` tables today.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Pages" and "Data model".
- `viewer/src/map/ProjectMap.tsx` — the drawing to adapt.
- `scripts/roadmap-map.mjs` — how the tables are read, and the links between epics.
- `projects/kaizen/OVERVIEW.md` — sections "Phases" and "Map".

## Deliverables

- The `phase` table, and the area and phase of an epic.
- The import of both from `OVERVIEW.md`.
- The Map view of one project.

## Subtasks

- [x] Add the table and the columns, and compare them in the import report.
- [x] Return the phases, the epics, and their links from the API.
- [x] Ask for a project when the filter has all of them.
- [x] Say when a project has no phases.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the Kaizen Map with the viewer for the same commit: the same phases, areas, epics, and links.
- A browser test opens an epic from the Map with the mouse and with the keyboard, at 390 px and 1280 px.

## Acceptance criteria

- [x] The Kaizen Map places every epic in the same area and phase as the viewer.
- [x] Every epic on the Map opens its item by keyboard.
- [x] The page does not scroll horizontally at 390 px; only the drawing does.
- [x] A project without phases shows a message instead of an empty drawing.

## Out of scope

- Editing areas and phases: PB-E06-T10.
- Defining phases for the other projects.

## Result

The Map view is implemented, and waits for the merge.

- The import reads the phases of a project and the place of each epic from `OVERVIEW.md`, and its report compares them.
- `GET /api/map` answers with the phases, areas, epics, and links of one project. A prerequisite moves to the earliest phase that waits for it, as in the viewer.
- The Map always has every epic of the project. The filters fade the epics that do not pass, and the page says how many pass.
- An epic without a phase appears in a list below the drawing.

**Difference from the viewer:** the areas come in the order in which they start, because the database does not keep the order of the table rows.

**Checks:** for commit `1f7922d`, the Kaizen Map and the viewer have the same 5 phases, 5 areas, 24 epics, and 46 links. The export file now has the schema version 2, so an older `board/data/roadmap.json` must be exported again.
