---
id: PB-E03-T16
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [DS-E02-T13]
---

# Use the design system lilac tone for the Blocked badge

## Objective

The Blocked status badge of the roadmap viewer comes from the lilac `StatusBadge` tone of `@fradelli/ui`, with no classes painted by the viewer.

## Context

- PB-E03-T15 made Blocked lilac. `@fradelli/ui@0.9.0` has no lilac `StatusBadge` tone, so `RoadmapStatus` paints the neutral tone with the lilac primitive tokens through `STATUS_BADGE_CLASS`, an exception recorded in the PB-E03-T15 component table.
- DS-E02-T13 adds the lilac tone and publishes it in a new version.

## Decisions

- 2026-12-03, maintainer: create this task from PB-E03-T15, to start once the design system version with the lilac tone is published.

## Inputs

- `viewer/package.json` and `viewer/package-lock.json` — the `@fradelli/ui` version.
- `viewer/src/components/pieces.tsx` — `STATUS_BADGE_CLASS` and `RoadmapStatus`.
- `viewer/src/lib/roadmap.ts` — `STATUS_TONE`.
- `projects/playbook/epics/E03-roadmap-viewer/T15-align-viewer-visual-details.md` — `Result`, the component table with the exception.
- `projects/design-system/epics/E02-component-quality/T13-collect-roadmap-viewer-improvements.md` — the published version in its `Result`.

## Deliverables

- The viewer on the `@fradelli/ui` version that has the lilac tone.
- `STATUS_TONE.BLOCKED` set to the lilac tone, and `STATUS_BADGE_CLASS` removed.
- The lilac exception removed from the component table of PB-E03-T15, with a pointer to this task.

## Subtasks

- [ ] Update `@fradelli/ui` in `viewer` to the version recorded in DS-E02-T13.
- [ ] Use the lilac tone for Blocked and delete `STATUS_BADGE_CLASS`.
- [ ] Remove the exception from the PB-E03-T15 component table.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- `rg -n "STATUS_BADGE_CLASS|lilac" viewer/src/components` finds nothing.
- Browser at desktop, 390 px, and 320 px: the Blocked badge in Kanban, Matrix, and Home is lilac with AA contrast, and no page scrolls horizontally.

## Acceptance criteria

- [ ] The Blocked badge uses the design system lilac tone with no viewer classes.
- [ ] The component table of PB-E03-T15 no longer lists the lilac exception.

## Out of scope

- The other candidates of DS-E02-T13.

## Result

Not started.
