---
id: PB-E03-T07
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T03]
---

# Design the visual map for developers

## Objective

The maintainer approves one design of the viewer as a visual map where a developer sees which tasks come next and what each one does.

## Context

- The overview lists ready tasks by title, and the `Map` tab shows epics, not tasks. Neither says what a task does or what it unlocks.
- The data already exists: the `Objective` of each task is one sentence, and `depends_on` and the priority are in the roadmap.
- The maintainer is still thinking about the form, so this task proposes and does not build.

## Decisions

- 2026-11-29, maintainer: reorganize the playbook as a visual map for the person who develops. The next tasks and what they do must be easier to see. The design is open.
- 2026-11-29, maintainer: priority `P2`.

## Inputs

- `viewer/app.js` — `overviewPage`, the task page, and the kanban: what a developer sees today.
- `viewer/map.js` — the epic map.
- `scripts/build-roadmap-view.mjs` — `buildRoadmapData`: which task fields the page receives.
- `projects/playbook/epics/E03-roadmap-viewer/T03-add-project-map-view.md` — "Decisions": the map choices that are open to change.
- `https://github.com/moul/depviz`, `https://github.com/gastownhall/beads`, `https://github.com/MrLesk/Backlog.md`, and `https://linear.app/docs/timeline` — references for ready work, dependencies, and timelines.

## Deliverables

- `docs/decisions/roadmap-visual-map.md`: the questions a developer asks the viewer, the references studied, the options with their cost, and the approved design.
- One static mockup for each option, with real tasks, under `docs/decisions/roadmap-visual-map/`.
- Tasks registered for the approved design.

## Subtasks

- [ ] List, with the maintainer, the questions the page must answer, such as "what do I start now?" and "what does this unlock?".
- [ ] Study the references and record what each one answers.
- [ ] Draw at least two options. Candidates (proposals): a "now, next, waiting" home with the objective of each task and the number of tasks it unlocks; a task-level map that opens from an epic; a focus view with one task, its prerequisites, and what it unlocks.
- [ ] Say for each option which tabs stay, merge, or leave, and which data is missing.
- [ ] Record the choice of the maintainer and register the tasks to build it.

## Validation

- Each mockup opens in a browser at 1440 and 390 px, with the text of real tasks.
- `npm run roadmap:check` passes with the registered tasks.

## Acceptance criteria

- [ ] `docs/decisions/roadmap-visual-map.md` compares at least two options and names the one the maintainer approved.
- [ ] Every mockup shows the next tasks with what each one does in words, not only its ID.
- [ ] The tasks that build the approved design are in the project index.

## Out of scope

- Changing the viewer; the registered tasks do it.
- Changing status from the page and publishing the page, as in the epic.

## Result

Not started.
