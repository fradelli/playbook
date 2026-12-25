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

- [x] Update `@fradelli/ui` in `viewer` to `0.10.0`.
- [x] Use the lilac tone for Blocked and delete `STATUS_BADGE_CLASS`.
- [x] Replace the glass tooltip classes, the info button, and the document styles.
- [x] Update the component tables of PB-E03-T08 and PB-E03-T15.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- `rg -n "STATUS_BADGE_CLASS|GLASS_TOOLTIP|prose-roadmap|fd-primitive" viewer/src` finds nothing.
- Browser at desktop, 390 px, and 320 px: the Blocked badge in Kanban, Matrix, and Home is lilac with AA contrast, the tooltips are glass, a document keeps its headings, lists, checklists, and code, and no page scrolls horizontally.

## Acceptance criteria

- [x] The Blocked badge uses the design system lilac tone with no viewer classes.
- [x] The tooltips, the info button, and the document prose use the design system, with no copy of their styles in the viewer.
- [x] The component tables of PB-E03-T08 and PB-E03-T15 no longer list the replaced exceptions.

## Out of scope

- A rose tone for Cancelled and an urgent variant for P0: open owner decisions in the design system.

## Result

Done on 2026-12-24 with [PR #151](https://github.com/fradelli/playbook/pull/151), merged as `6716c9d`.

- The viewer runs on `@fradelli/ui@0.10.0` from public npm. The Blocked badge, the glass tooltips, the info button, and the document prose come from the design system. Two viewer rules for documents remain: the anchor offset and the text of a missing record.
- 207 tests, typecheck, build, `roadmap:check`, and `skill:check` passed.
- Browser at 1280, 390, and 320 px: no horizontal page scroll and no console error on Home, Matrix, Kanban, and task pages; the Blocked badge has 13.33:1 contrast. The map and the dependency graph were checked at 1280 and 390 px.
- DS-E02-T13 stays open only for two owner decisions that this task does not use; its lilac tone is published.
