---
id: KZ-E06-T27
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Mark external activities as done with a checkbox

## Objective

Let the owner mark a sport practice or specific workout as done from a checkbox on its card, on any date that has already started, while future activities stay blocked.

## Context

- The [KZ-E06-T23](T23-record-external-activities-retrospectively.md) manual journey failed on 2026-12-03 on `developer` (`eeb0bbf`): a timed practice without a warm-up has no record action.
- Since the schedule grid replaced the daily page (Kaizen PRs #86 and #102), the grid card `TrainingCalendarEvent` opens only `TrainingActivityEditorContent`, which edits the schedule and has no record action.
- The record control (`TrainingActivityControls`, mode `record_completed`) is reachable only on the activity page, which calls `notFound()` without a structured session or a warm-up, and in the day list, which opens only for activities without a time or shorter than one minute.
- `isTrainingExecutionDateEditable` accepts only yesterday and today. Planned days older than yesterday are projected and not materialized by `ensureScheduledTrainingDay`.

## Decisions

Made by the owner on 2026-12-03 and 2026-12-04:

- A checkbox, like the to-do checkbox in `ScheduleReservationCard`, replaces the "Registrar treino" button everywhere it appears.
- Checking opens the existing completion dialog: intensity and energy are required, the comment is optional.
- Closing the dialog without saving leaves the checkbox unchecked. After saving, the checkbox stays checked and cannot be unchecked.
- The lower limit of the execution window is removed for every activity type: any past date accepts recording and execution, including structured workouts.
- Nothing that has not happened yet can be done: future dates and today's activities whose planned start has not passed show a disabled checkbox, and the server refuses them.
- Priority `P1`, set by the owner on 2026-12-04.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`51043af`).

- `docs/architecture/TARGET-ARCHITECTURE.md`: layer boundaries for domain, application, data, and UI.
- `src/features/training/domain/training-edit-window.ts` and `training-edit-window.test.ts`: the yesterday-and-today window to replace.
- `src/features/training/domain/training-retrospective-record.rules.ts`: the activity types that use the checkbox.
- `src/features/training/application/mutate-training-day.ts` and `mutate-training-day.test.ts`: server checks on the execution date.
- `src/features/training/data/ensure-scheduled-training-day.ts` and `ensure-scheduled-training-day.test.ts`: materialization of past planned days.
- `src/features/training/data/prisma-training-repository.ts`: `record_completed` and status rules.
- `src/app/workout/training-actions.ts`: the server action the checkbox calls.
- `src/features/training/ui/components/training-calendar-event/training-calendar-event.tsx` and `training-calendar-event.test.tsx`: the grid card.
- `src/features/training/ui/components/training-listed-event/training-listed-event.tsx`: the day-list entry.
- `src/features/training/ui/components/training-day-page/components/training-activity-card/training-activity-card.tsx`: the activity card on the activity page.
- `src/features/training/ui/components/training-day-page/components/training-activity-controls/training-activity-controls.tsx`: the current record button.
- `src/features/training/ui/components/training-day-page/components/training-activity-completion-dialog/training-activity-completion-dialog.tsx`: the dialog the checkbox opens.
- `src/features/training/ui/components/training-day-page/components/training-activity-editor-content/training-activity-editor-content.tsx`: the editor that keeps feedback correction.
- `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.ts`: draft rules tied to the window.
- `src/features/schedule/ui/components/schedule-reservation-card/schedule-reservation-card.tsx`: the to-do checkbox to match.
- `messages/pt-BR.json` and `messages/en.json`: record and window copy.
- `tests/integration/training-mutations.test.ts`: PostgreSQL coverage for recording.

## Expected behavior

- Sport practices and specific workouts show a checkbox on the grid card, in the day list, and on the activity card.
- Clicking an unchecked, enabled checkbox opens the completion dialog. Saving marks the activity completed and the checkbox checked.
- A checked checkbox ignores clicks. "Corrigir avaliação" stays in the editor that opens from the card.
- The checkbox is disabled, with a tooltip, for a future date and for an activity of today whose planned start is later than now in `America/Sao_Paulo`. An activity of today without a planned start is enabled.
- Structured workouts keep "Iniciar treino", which is now allowed on any past date and still blocked on future dates.
- Offline behavior: the dialog keeps its local draft and its current error messages when the save fails. No new offline path is added.

## Deliverables

- An execution-window rule without a lower limit, refusing future dates and today's activities whose planned start has not passed.
- Server mutations and day materialization using that rule for any past date.
- A completion checkbox on the grid card, day list, and activity card, replacing the "Registrar treino" button.
- Feedback correction reachable from the editor for completed sport practices and specific workouts.
- Updated `pt-BR` and `en` messages.
- Unit tests for the rule and the checkbox, and PostgreSQL integration tests for recording an old date and refusing a future one.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Replace the window in `training-edit-window.ts` and cover past, today before and after the planned start, untimed today, and future cases.
- [x] Apply the rule in `mutate-training-day.ts` and `ensure-scheduled-training-day.ts`, so a planned day older than yesterday is materialized when an activity is recorded.
- [x] Add the checkbox to the grid card, day list, and activity card, and remove the "Registrar treino" button.
- [x] Keep "Corrigir avaliação" in the editor for completed sport practices and specific workouts.
- [x] Update messages, unit tests, and integration tests.
- [x] Run the manual journey on a throwaway local database.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations, backup and restore, and build.
- Unit tests prove that the rule refuses a future date and a later-today planned start, and accepts a date 30 days in the past.
- An integration test records a sport practice dated seven days ago and refuses one dated tomorrow.
- Manual journey on a throwaway local database with the imported plan: check yesterday's footvolley in the grid and save the dialog; check a practice from last week; close the dialog without saving and see the checkbox unchecked; see a disabled checkbox on a future date and on a later-today activity.

## Acceptance criteria

- [x] A timed sport practice without a warm-up is marked done from the grid checkbox, and its unknown times stay empty.
- [x] A sport practice or specific workout from seven days ago is marked done, and the server accepts it.
- [x] A future activity and a later-today activity show a disabled checkbox, and the server refuses to complete them.
- [x] Closing the dialog without saving leaves the checkbox unchecked, and a saved activity cannot be unchecked.
- [x] No "Registrar treino" button remains in the grid card, day list, or activity card.

## Out of scope

- The activity-editor rebuild planned for KZ-E11-T09 to KZ-E11-T11.
- Completed styling in the grid beyond the checked checkbox.
- An action that returns a completed activity to scheduled.

## Result

Delivered in Kaizen PR #107, merged into `developer` as `94302c7` on 2026-12-04. The final CI run passed all seven jobs; local `pnpm run ci` passed with 693 unit and 87 integration tests (baseline on `51043af`: 683 and 86).

Manual journey on 2026-12-04, local app on a throwaway PostgreSQL with the imported plan: yesterday's Footvolley Training (2026-12-03, 12:00) opened the dialog from the grid checkbox; closing without saving left it unchecked; saving stored `completed` with intensity and energy and empty times, and the box stayed checked and ignored clicks. "Corrigir avaliação" opened from the editor. A practice on 2026-11-26 was recorded. A practice today at 20:00 and one tomorrow showed a disabled checkbox with its tooltip.

Decision made during delivery: past dates show the active plan from its activation date, or from yesterday when the plan is newer. Open points: the day list and activity card were covered by unit tests only; the mockups `docs/product/telas/meu-dia.svg` and `meu-dia-grade.html` still show "Registrar treino ›".
