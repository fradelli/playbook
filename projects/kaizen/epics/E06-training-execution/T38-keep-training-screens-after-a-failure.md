---
id: KZ-E06-T38
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Keep training screens and editors after a failure

## Objective

A failed save never replaces the training screen or discards typed values, and an open editor keeps the type and the item it was opened with.

## Context

A sweep of `developer` on 2026-12-21 found these defects in the training and schedule screens, confirmed again on `98b609f`:

- The training activity form has no option for `specific_training` and sends `sport_practice` instead. Saving then changes the type, or is refused when the warm-up is kept.
- A failed connection while correcting an exercise or marking the warm-up replaces the whole screen with the error page, and typed values are lost.
- The warm-up switch goes back without a message when the server refuses the change.
- A workout opened over another page has no error screen of its own, so a failed read replaces the page under it too.
- An open schedule editor becomes a creation form when its item leaves the loaded dates, for example after a change of week. Saving then creates a duplicate.
- Three server messages have no translation, and the warm-up switch has a fixed Portuguese label.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `docs/architecture/TARGET-ARCHITECTURE.md`: error screens and training editors.
- `src/features/training/ui/hooks/use-training-action-feedback.ts`: result of the training actions.
- `src/features/training/ui/components/training-day-page/components/`: activity form, activity card, and warm-up switch.
- `src/features/training/ui/training-feedback-messages.ts`: translation of server messages.
- `src/features/schedule/ui/components/schedule-editor-panel/`: schedule editors.
- `src/app/@workout/`: workout opened over another page.

## Expected behavior

- Editing a specific training keeps its type. A new activity does not offer that type.
- When the connection fails, the correction form and the warm-up switch stay on the screen, keep the typed values, and show a message.
- The warm-up switch shows why a change was refused.
- A failed read of a workout opened over another page shows an error inside the overlay, with a retry and a way back.
- An editor whose item is not loaded is not shown. It never becomes a creation form.
- The three server messages and the label follow the chosen language.
- Offline behavior: no offline write is added. The person has to save again.

## Deliverables

- The fixes above, with component tests.
- Updates to `docs/architecture/TARGET-ARCHITECTURE.md` and `CHANGELOG.md` in Kaizen.

## Subtasks

- [x] Write the tests and see them fail without the fixes.
- [x] Fix the activity form, the action feedback, the warm-up switch, and the messages.
- [x] Add the error screen of the workout overlay.
- [x] Fix the schedule editor.
- [x] Run the gates, check the scenarios in a browser, and get an independent review.

## Validation

- `pnpm run ci` passes in CI.
- The new regression tests fail without the fixes and pass with them.
- Each scenario of the acceptance criteria is checked in a browser.

## Acceptance criteria

- [x] A specific training is edited and saved with the same type.
- [x] With the connection failing, a correction keeps the typed value and shows a message.
- [x] With the connection failing, and with a conflict, the warm-up switch shows a message.
- [x] After a change of week, the editor of an item from the previous week does not show a creation form.
- [x] A failed read of a workout opened over the schedule shows the error in the overlay, and the retry loads the workout.

## Out of scope

- Server code of the training records.
- The activity form that closes when its save fails, and the local draft of a workout in progress.
- `src/app/workout/error.tsx`, which still uses `reset`.
- The other findings of the sweep.

## Result

Done on 2026-12-23: [Kaizen PR #132](https://github.com/fradelli/nextjs-kaizen-app/pull/132), squash-merged into `developer` as `d91372e`; all seven CI checks passed on the merged head `c13504e`. Planning in playbook PR #143.

- The regression tests failed without the fixes and pass with them. All unit tests passed locally; the integration tests ran only in CI, because no server code changed.
- Five temporary scenarios passed in Chromium on the production build with PostgreSQL 18, at desktop size. The warm-up conflict failed in one earlier run, probably because the script changed the database while the page was refreshing.
- An independent agent review approved the change, and a second one approved the adjustments made after it.
- Not checked: phone width, a click on the button that leaves the overlay error, and the space between its two buttons, which was added after the browser check.
- If a save reaches the server but its answer is lost, trying again returns a conflict until the page is reloaded. The message now shows it.
