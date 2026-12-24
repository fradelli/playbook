---
id: KZ-E12-T29
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Share the confirmation dialog, action messages, and route error

## Objective

Every confirmation, every one-sentence result of an action, and every page that failed to load looks and works the same in the schedule, training, and nutrition.

## Context

- A component review of 2026-12-23, asked by the owner, found the same three needs solved again in each feature.
- Seven places build a confirmation dialog, with different button order, styles, and position on a phone. The dialogs that make a training or a nutrition plan active are nearly the same code.
- About 15 places show an error as a bare paragraph, several without any style.
- Three components build the same error with a retry for a whole page.

## Decisions

- 2026-12-24, owner: start with the confirmation dialog, the messages, and the page error.

## Inputs

- `src/components/shared/` — the shared components.
- `src/features/schedule/ui/`, `src/features/training/ui/`, and `src/features/nutrition/ui/` — the dialogs, messages, and errors.
- `docs/product/telas/guia-de-estilo.md` — section "Component patterns".

## Expected behavior

- A confirmation has the safe answer first and the action last in keyboard order. Its position is the one of the design system's dialog: the bottom of a phone, the center of a wider screen.
- A confirmation that loses something starts with the focus on the safe answer. While its action runs, it does not close.
- An error beside a control is one sentence in the error color, announced to screen readers. A message with a title or buttons stays an `Alert`.
- A page that failed to load shows what failed and "Tentar novamente" in the middle of the page.

## Deliverables

- `ConfirmDialog`, `PlanActivateDialog`, `ActionMessage`, and `RouteError` in `src/components/shared/`, and their use in the three features.
- The replaced components removed.
- Tests, rows in the pattern table, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Add the shared components with tests.
- [x] Use them in the schedule, training, and nutrition, and remove the replaced ones.
- [x] Update the pattern table and the CHANGELOG.
- [x] Check the dialogs in a browser on phone and desktop widths and by keyboard.

## Validation

- Unit tests cover button order, initial focus, the pending state, form submission, and the notice with one button.
- `pnpm run ci` passes.

## Acceptance criteria

- [x] No feature builds a confirmation from `DialogContent` itself.
- [x] No feature shows an action error as an unstyled paragraph.
- [x] `src/app/nutrition/error.tsx`, `src/app/workout/error.tsx`, `src/app/@workout/error.tsx`, and `src/app/global-error.tsx` show the same component.

## Out of scope

- Plan cards, form dialogs, selects, and text fields.
- The colors of `@fradelli/ui` 0.10.0: KZ-E10-T11.
- Loading screens.

## Result

Done on 2026-12-24: [Kaizen PR #140](https://github.com/fradelli/nextjs-kaizen-app/pull/140), squash-merged into `developer` as `62dce42`; all seven CI checks passed on the merged head. Planning in playbook PR #152.

- Checked in Chromium at phone and desktop widths, with focus and Escape: leaving the nutrition editor, starting and discarding a workout, deleting an activity, making a plan active, and the page error of nutrition and training. Moving and deleting a schedule block were checked by unit tests only.
- An independent agent review asked for changes. The sentence for the first nutrition plan was restored. Its other main finding, a lost bottom position on phones, did not hold in the browser: `@fradelli/ui` places every dialog there.
- Still open, with no task: the card of a nutrition plan without a name shows no title.
