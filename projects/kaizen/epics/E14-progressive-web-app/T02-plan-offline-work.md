---
id: KZ-E14-T02
epic: KZ-E14
project: kaizen
repository: fradelli/playbook
depends_on: [KZ-E14-T01]
---

# Plan the Kaizen offline work from the map

## Objective

Turn the approved offline map into roadmap work: every open task states its offline behavior, and every built area that changes has its own task.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/plans/pwa/OFFLINE-MAP.md` — classes, redesigns, and conflict rules.
- `projects/kaizen/README.md` — open tasks and their status.
- `standards/general/writing.md` — section "Optional sections", for the `Expected behavior` lines.

## Deliverables

- An offline line in the `Expected behavior` section of every open Kaizen task that the map lists.
- New tasks in `projects/kaizen/epics/E14-progressive-web-app/`, one per built area whose class is `read offline` or `write offline`, in the project index and the epic `Order` table.

## Subtasks

- [ ] Add the offline line to each open task the map lists, creating its `Expected behavior` section when missing.
- [ ] Create one task per built area that changes, with the map row as its main input and `depends_on` on KZ-E14-T03.
- [ ] Add the new tasks to `projects/kaizen/README.md` and the KZ-E14 `Order` table.
- [ ] Run `npm run roadmap:check`.

## Validation

- `npm run roadmap:check` passes.
- Every map row with class `read offline` or `write offline` points to a task ID.

## Acceptance criteria

- [ ] Every open task listed in the map has an offline line in `Expected behavior`.
- [ ] Every built area with class `read offline` or `write offline` has a task in KZ-E14.
- [ ] `npm run roadmap:check` passes on the pull request.

## Result

Not started.
