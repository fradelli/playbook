---
id: KZ-E10-T11
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [DS-E02-T19]
---

# Install `@fradelli/ui` 0.10.0

## Objective

Kaizen runs on the exact `@fradelli/ui@0.10.0` from public npm, and the schedule keeps a quiet selection after the primary color and the focus ring turn neutral.

## Context

- `0.10.0` changes `--fd-color-primary`, `--fd-color-focus-ring`, and `--fd-focus-color` from yellow to the light neutral. The changelog asks each consumer to check where it reads one of these tokens to show something other than focus.
- The schedule reads the focus ring token for the outline of the drop preview and for the strip that keeps an activity beside a block. With the new value both would turn almost white.
- `0.10.0` also corrects borders of Table, Accordion, and `FieldLabel`, and the invalid state of Switch.

## Decisions

- 2026-12-23, owner: update Kaizen to the new version when it is published. This promotes the task to `READY`.

## Inputs

- `fradelli/design-system: CHANGELOG.md` — section `0.10.0`, with the migration note.
- `package.json` and `pnpm-lock.yaml` — the `@fradelli/ui` dependency.
- `src/features/schedule/ui/components/schedule-card/schedule-card.module.css` — `.preview` and `.sideStrip`.
- `docs/product/telas/componentes-shadcn.md` — the version in use.

## Deliverables

- `package.json` and `pnpm-lock.yaml` on `0.10.0`.
- The drop preview and the side strip on a neutral token that is not the focus ring.
- The version in the component document and an entry in `CHANGELOG.md`.

## Subtasks

- [x] Install `0.10.0` with an exact version.
- [x] Move the drop preview and the side strip to a neutral token.
- [x] Check the schedule and the workout in the browser.

## Validation

- `pnpm run ci` passes.
- `rg -n "focus-ring" src` finds only focus styles.
- Browser at desktop and 390 px: the schedule, its drop preview, and the workout page.

## Acceptance criteria

- [x] `package.json` pins `@fradelli/ui` to `0.10.0`, without a range.
- [x] No Kaizen style uses the focus ring token to show anything other than focus.

## Out of scope

- The component skeletons of `0.10.0` in the loading screens.
- The remaining Mira adoption, which stays in KZ-E10-T09.

## Result

Done on 2026-12-24 with [Kaizen PR #142](https://github.com/fradelli/nextjs-kaizen-app/pull/142), merged into `developer` as `a9a7ebf`.

- The seven CI checks passed. Locally, 1002 unit, 165 integration, and 14 schedule browser tests passed.
- The owner allowed `minimumReleaseAgeExclude` for this exact version, because it was less than 24 hours old. Remove it with the next update.
- Browser at 1280 and 390 px: the schedule and the workout. The drop preview was checked at 1440 px only, and the side strip has no screenshot.
- One schedule browser run failed at the start of a keyboard drag and the later runs passed. The cause is not proven.
