---
id: PB-E03-T16
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [DS-E02-T13]
---

# Use the design system lilac tone for the Blocked badge

## Objective

The viewer runs on `@fradelli/ui@0.10.0`, and the pieces it made by hand come from the design system: the Blocked badge, the glass tooltip, the info button, and the document prose.

## Context

- PB-E03-T15 made Blocked lilac. `@fradelli/ui@0.9.0` has no lilac `StatusBadge` tone, so `RoadmapStatus` paints the neutral tone with the lilac primitive tokens through `STATUS_BADGE_CLASS`, an exception recorded in the PB-E03-T15 component table.
- DS-E02-T13 built the lilac tone and the other candidates found by the viewer: a glass `surface` on `TooltipContent`, `InfoButton`, and `Prose`. All of them are in `0.10.0`.
- `0.10.0` also changes the primary color and the focus ring from yellow to the light neutral.

## Decisions

- 2026-12-03, maintainer: create this task from PB-E03-T15, to start once the design system version with the lilac tone is published.
- 2026-12-23, owner: update the playbook to the new version when it is published. The task covers the other candidates of DS-E02-T13 too, because the design system built them for the viewer.

## Inputs

- `viewer/package.json` and `viewer/package-lock.json` — the `@fradelli/ui` version.
- `viewer/src/components/pieces.tsx` — `STATUS_BADGE_CLASS`, `GLASS_TOOLTIP`, and `InfoTip`.
- `viewer/src/lib/roadmap.ts` — `STATUS_TONE`.
- `viewer/src/map/ProjectMap.tsx` — the map tooltip and the palette tokens.
- `viewer/src/markdown/Markdown.tsx` and `viewer/src/styles.css` — the document prose.
- `projects/playbook/epics/E03-roadmap-viewer/T15-align-viewer-visual-details.md` — `Result`, the component table with the exception.
- `projects/design-system/epics/E02-component-quality/T13-collect-roadmap-viewer-improvements.md` — the candidates and the published version in its `Result`.

## Deliverables

- The viewer on `@fradelli/ui@0.10.0`.
- `STATUS_TONE.BLOCKED` set to the lilac tone, and `STATUS_BADGE_CLASS` removed.
- `GLASS_TOOLTIP` replaced by `surface="glass"`, `InfoTip` built on `InfoButton`, and the document styles replaced by `Prose`.
- The palette colors read from the public category tokens instead of the primitive ones.
- The replaced exceptions updated in the component tables of PB-E03-T08 and PB-E03-T15, with a pointer to this task.

## Subtasks

- [ ] Update `@fradelli/ui` in `viewer` to `0.10.0`.
- [ ] Use the lilac tone for Blocked and delete `STATUS_BADGE_CLASS`.
- [ ] Replace the glass tooltip classes, the info button, and the document styles.
- [ ] Update the component tables of PB-E03-T08 and PB-E03-T15.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- `rg -n "STATUS_BADGE_CLASS|GLASS_TOOLTIP|prose-roadmap|fd-primitive" viewer/src` finds nothing.
- Browser at desktop, 390 px, and 320 px: the Blocked badge in Kanban, Matrix, and Home is lilac with AA contrast, the tooltips are glass, a document keeps its headings, lists, checklists, and code, and no page scrolls horizontally.

## Acceptance criteria

- [ ] The Blocked badge uses the design system lilac tone with no viewer classes.
- [ ] The tooltips, the info button, and the document prose use the design system, with no copy of their styles in the viewer.
- [ ] The component tables of PB-E03-T08 and PB-E03-T15 no longer list the replaced exceptions.

## Out of scope

- A rose tone for Cancelled and an urgent variant for P0: open owner decisions in the design system.

## Result

Not started.
