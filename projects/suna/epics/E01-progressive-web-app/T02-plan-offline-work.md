---
id: SU-E01-T02
epic: SU-E01
project: suna
repository: fradelli/playbook
depends_on: [SU-E01-T01]
---

# Plan the Suna offline work from the map

## Objective

Turn the approved Suna offline map into roadmap work, so built areas get a task and planned areas are created with their offline behavior.

## Inputs

- `fradelli/nextjs-suna-app: docs/frontend/sandicts-offline-map.md` — classes, redesigns, and push events.
- `projects/suna/README.md` — Suna tasks at the time.
- `projects/playbook/epics/E01-project-migration/T03-create-suna-roadmap.md` — the task that creates the remaining Suna epics.

## Deliverables

- New tasks in `projects/suna/epics/E01-progressive-web-app/`, one per built area whose class is `read offline` or `write offline`, in the project index and the epic `Order` table.
- An offline line in the `Expected behavior` of every open Suna task the map lists.
- The map path in the `Inputs` of PB-E01-T03 while it is open, so new Suna tasks carry their offline behavior and push events.

## Subtasks

- [ ] Create one task per built area that changes, with `depends_on` on SU-E01-T04.
- [ ] Add the offline line to each open Suna task the map lists.
- [ ] Add the map to the `Inputs` of PB-E01-T03 if it is not `DONE`.
- [ ] Run `npm run roadmap:check`.

## Validation

- `npm run roadmap:check` passes.
- Every map row with class `read offline` or `write offline` for a built area points to a task ID.

## Acceptance criteria

- [ ] Every built area with class `read offline` or `write offline` has a task in SU-E01.
- [ ] Every open Suna task listed in the map has an offline line in `Expected behavior`.
- [ ] PB-E01-T03 lists the map in `Inputs`, or is already `DONE`.

## Result

Not started.
