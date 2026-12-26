---
id: DS-E02-T23
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Fix the race in the Select stories that reopen the listbox

## Objective

Make the `Select` stories that reopen the listbox pass or fail for the same reason on every run.

## Context

- The `Inside Dialog` story failed in Release runs on 2026-12-03 and 2026-12-23, and in the CI of version PR #54 on 2026-12-26. It passed on rerun.
- The story clicks the trigger while the previous listbox is still in its 100 ms exit animation. Base UI reopens the Select one frame after the click. The story accepts the old listbox as visible and presses Escape while the Select is closed, so Escape closes the Dialog.
- Measured in Chromium with synthetic events, 12 runs per case: the current order closed the Dialog 12 times; waiting for `aria-expanded="true"` kept it open 12 times. With the listbox open, Escape never closed the Dialog, so the component is correct.

## Decisions

- 2026-12-26, owner: fix both stories now and open the pull request.

## Inputs

- `src/stories/components/select/select.stories.tsx` — the `KeyboardAndEscape` and `InsideDialog` stories.

## Deliverables

- Both stories wait for `aria-expanded="true"` on the trigger after they reopen the Select.

## Subtasks

- [x] Add the wait to `KeyboardAndEscape` and `InsideDialog`.
- [x] Run the Select stories five times in a row.

## Validation

- `npx vitest run --project storybook src/stories/components/select` passes five times in a row.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] After a story reopens the Select, it presses Escape only when the trigger has `aria-expanded="true"`.
- [x] The Select stories pass five times in a row.
- [x] No file under `src/components/` changes.

## Out of scope

- The `Select` and `Dialog` components.
- A package release.

## Result

Done on 2026-12-26: [design system PR #55](https://github.com/fradelli/design-system/pull/55), merged into `main` as `3b0d860`; planning in playbook PR #180 (`56fb81f`).

- `KeyboardAndEscape` and `InsideDialog` wait for `aria-expanded="true"` on the trigger after they reopen the Select. Only `src/stories/components/select/select.stories.tsx` changed.
- The Select stories passed five times in a row and all 127 Storybook tests passed locally. `npm run ci` passed in GitHub CI at `a0f4daa`.
- No release: stories are not in the package.
