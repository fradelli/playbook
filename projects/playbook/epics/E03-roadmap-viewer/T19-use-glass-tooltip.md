---
id: PB-E03-T19
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Use a glass background for the viewer tooltips

## Objective

The maintainer keeps seeing the map and the page behind a tooltip, instead of a solid box that hides them.

## Context

- The `Tooltip` of `@fradelli/ui@0.9.0` paints a solid `bg-surface-elevated` background and has no surface option. The design system glass (`fd-surface-glass`) exists only in `Card`.
- The glass surface token `--fd-surface-glass-background` is `--fd-color-surface` at 80%. The map card behind a tooltip has that same color, so at 80% the tooltip looked solid. Its 12 px blur also left the background unreadable.

## Decisions

- 2026-12-08, maintainer: try the glass background on the tooltip in the viewer, and point it to the design system as an improvement if it works.
- 2026-12-08, maintainer: approved after a browser trial at 80% and 12 px, then 50% and 12 px. The tooltip background is `--fd-color-surface` at 50% with a 4 px blur, and keeps the glass border and shadow tokens. The arrow follows the popup. It falls back to the solid background when the system or the page asks for less transparency, like `fd-surface-glass`.
- 2026-12-08, maintainer: the viewer applies it as a recorded exception until the design system has a glass option on `Tooltip`, collected in DS-E02-T13.

## Inputs

- `viewer/src/components/pieces.tsx` — `TaskTooltips` and `InfoTip`.
- `viewer/src/map/ProjectMap.tsx` — the station tooltip.
- `viewer/node_modules/@fradelli/ui/dist/styles.css` — the `fd-surface-glass` rules and tokens.
- `projects/design-system/epics/E02-component-quality/T13-collect-roadmap-viewer-improvements.md` — the candidate list.

## Deliverables

- One shared set of tooltip classes in the viewer, applied to every tooltip, built from design system tokens.
- The glass tooltip recorded as a candidate in DS-E02-T13.

## Subtasks

- [x] Define the glass tooltip classes once and apply them to the task, help, and map tooltips.
- [x] Fall back to the solid background for reduced transparency.
- [x] Add the glass tooltip to the candidates of DS-E02-T13.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- Browser on the Kaizen map and the Matrix: the tooltip background computes to the surface color at 50% with `blur(4px)`, the arrow matches, and the lane lines show through.

## Acceptance criteria

- [x] Every viewer tooltip shows the map or page behind it through a 50% background with a 4 px blur.
- [x] With reduced transparency, tooltips are solid.
- [x] DS-E02-T13 lists a glass option on `Tooltip` as a candidate.

## Out of scope

- Tooltip position, delay, and content.
- Changing `@fradelli/ui`; DS-E02-T13 decides and builds it.

## Result

Delivered in [PR #101](https://github.com/fradelli/playbook/pull/101), squash-merged into main at `444a9d6`, and [PR #102](https://github.com/fradelli/playbook/pull/102), squash-merged at `d1b17c2`, both on 2026-12-10. Roadmap check and Viewer build CI passed on heads `85111ec` and `f070f27`.

- `GLASS_TOOLTIP` in `viewer/src/components/pieces.tsx` gives the task chip, info, and map station tooltips one `--tooltip-background`: `--fd-color-surface` at 50%, with a 4 px blur and the glass border and shadow tokens. On the Kaizen map the station tooltip computes to the surface at 0.5 alpha with `blur(4px)`, and the maintainer approved the look.
- PR #102 fixed a gap found after #101: with `data-fd-transparency="reduce"` the popup turned solid but the arrow kept the glass. Now both compute to the elevated surface with no blur. The system `prefers-reduced-transparency` rule was checked in the built CSS, because the browser pane cannot switch that preference on.
- DS-E02-T13 lists a glass surface option on `Tooltip` as a candidate. 181 tests, roadmap check, viewer typecheck, build, and `git diff --check` passed.
