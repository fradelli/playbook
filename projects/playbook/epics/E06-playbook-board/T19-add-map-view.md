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

- [ ] Add the table and the columns, and compare them in the import report.
- [ ] Return the phases, the epics, and their links from the API.
- [ ] Ask for a project when the filter has all of them.
- [ ] Say when a project has no phases.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Compare the Kaizen Map with the viewer for the same commit: the same phases, areas, epics, and links.
- A browser test opens an epic from the Map with the mouse and with the keyboard, at 390 px and 1280 px.

## Acceptance criteria

- [ ] The Kaizen Map places every epic in the same area and phase as the viewer.
- [ ] Every epic on the Map opens its item by keyboard.
- [ ] The page does not scroll horizontally at 390 px; only the drawing does.
- [ ] A project without phases shows a message instead of an empty drawing.

## Out of scope

- Editing areas and phases: PB-E06-T10.
- Defining phases for the other projects.

## Result

Not started.
