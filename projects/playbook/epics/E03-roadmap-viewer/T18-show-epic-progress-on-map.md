---
id: PB-E03-T18
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Show epic progress on the map

## Objective

The maintainer reads from the project map which epics are done, which are under way and how far, and which have not started, without pointing at each station.

## Context

- Each station draws a ring in the color of its area and a center dot in the color of its status. The dot needs six colors and the legend to read, and every station looks equally prominent.
- The viewer data already gives each epic its `status` and `progress`, the share of its counted tasks that are `DONE`.

## Decisions

- 2026-12-04, maintainer: a done epic is filled with color, an epic under way shows a ring, and an epic not started stays without color. Claude creates and delivers this task in the pull request that also fixes the document rows and the dependency graph colors.
- 2026-12-04, maintainer: approved the encoding below.
  - `DONE`: a disc filled with the area color.
  - `IN_PROGRESS`: a gray track with an arc in the area color, as long as `progress`.
  - `BLOCKED`: the same arc in the lilac of the Blocked status.
  - `PLANNED` and `READY`: a thin gray ring.
  - `CANCELLED`: a dashed gray ring.
  - Prerequisites, which have no area, use the color of their project. The center status dot is removed. The tooltip and the accessible name keep the status and add the share of done tasks. The map shows its own legend of these shapes.
- 2026-12-04, maintainer: keyboard focus marks the station ID instead of painting the ring, so the ring keeps the progress arc.
- 2026-12-04, maintainer: the arc follows the done tasks, not only the epic status. A planned, ready, or in-progress epic with at least one done task shows the arc of its progress, and only an epic with no done task, and not in progress, stays gray. Several epics keep `READY` or `PLANNED` while their tasks advance, for example KZ-E10 at 80%.
- 2026-12-04, maintainer: a done epic keeps the earlier look, a full ring and a center dot in the area color, instead of a filled disc.
- 2026-12-04, maintainer: leaving a station with the pointer clears its highlight, instead of waiting until the pointer leaves the whole map. The whole station, ring, ID, and title, is one pointer target.

## Inputs

- `viewer/src/map/ProjectMap.tsx` — station drawing, tooltip, and accessible name.
- `viewer/src/pages/Map.tsx` — the legend under the map.
- `viewer/src/styles.css` — the map styles, an approved exception of the design system.
- `viewer/src/lib/roadmap.ts` — `STATUS_COLOR` and `PROJECT_COLOR`.
- `README.md` — the `Map` tab paragraph.

## Deliverables

- Stations drawn by status and progress as recorded in Decisions, with design system tokens only.
- A map legend that names each shape.
- The `Map` paragraph of `README.md` describing the encoding.

## Subtasks

- [x] Draw each station by status, with the progress arc for epics under way or blocked.
- [x] Color prerequisites by their project and remove the center status dot.
- [x] Add the share of done tasks to the tooltip and the accessible name.
- [x] Replace the status legend of the map with a legend of the shapes.
- [x] Describe the encoding in the `Map` paragraph of `README.md`.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- Browser on the Kaizen map, the only project with a map: a done epic, an in-progress epic, a ready epic with done tasks, and a planned epic without them each show the encoding of Decisions, and the legend shows the blocked arc in lilac. Pointer and keyboard highlight still work. At 390 px the map scrolls inside its card and the page does not scroll sideways.

## Acceptance criteria

- [x] Done epics show a full ring and a center dot, epics in progress, blocked, or with a done task show an arc as long as their progress, and epics with no done task have no color.
- [x] Prerequisites take the color of their project, and no station keeps the center status dot.
- [x] The tooltip and the accessible name of each station give its status and share of done tasks.
- [x] The map legend names every shape the map draws.

## Out of scope

- The layout of lanes, phases, and links, and which epics a highlight includes.
- Status colors and legends of the other pages.

## Result

Delivered in [PR #100](https://github.com/fradelli/playbook/pull/100), squash-merged into main at `54e493a` on 2026-12-04. Roadmap and Viewer build CI passed on head `bd01846`.

- On the Kaizen map, the only project with a map, all 21 stations matched their epic: done epics show a full ring and a center dot in the area color; KZ-E06, KZ-E13, and KZ-E14 (in progress) and READY or PLANNED epics with done tasks, such as KZ-E10 at 80% and PB-E01 at 75%, show their arc; KZ-E07, KZ-E08, KZ-E15, and KZ-E16 stay gray. The six-color status dot is gone; the done dot is the area-colored mark of the later decision.
- Prerequisites take their project color (Kaizen cyan). Tooltips and accessible names give the status and share of done tasks. The legend names each shape, and its blocked arc is lilac; no map has a blocked epic today.
- Pointer and Tab highlight neighbors, leaving a station clears the highlight, and keyboard focus marks the station ID. At 390 px the map scrolls inside its card with no page overflow.
- A hover renders only the stations whose highlight changes (21 of 21 before, 1 to 10 after, read from the React fiber tree). The same pull request fixed the Documents rows, the dependency graph colors, and the findings of a viewer audit; 181 tests, roadmap and skill checks, viewer typecheck, build, and `git diff --check` passed.
