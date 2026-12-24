---
id: KZ-E06-T39
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Keep typed training data and close the remaining editing gaps

## Objective

A person can create, edit, leave, and complete an activity without losing typed data.

## Context

A sweep of `developer` on 2026-12-21 left five defects that needed an owner decision, still present on `03f0511`. Editing an activity hides its local draft, and starting again erases the sets. A failed save closes the form. Back in a workout always goes to the schedule. A mobility activity without a session cannot be completed, and an activity cannot be created with the keyboard.

## Decisions

- 2026-12-24, owner: block the edit while a workout is in progress, and keep the form open after a failed save.
- 2026-12-24, owner: fix the other three defects too. The agent chose the behaviors below from the sweep report and the product rules.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`03f0511`).

- `docs/product/P0.md`: revisions, keyboard access, and history.
- `docs/product/telas/execucao.md`: leaving a workout.
- `docs/architecture/TARGET-ARCHITECTURE.md`, sections "Boundaries", "Client Components", "Transações e concorrência", and "Migrations".
- `src/features/training/ui/`: activity form, local draft, list, and grid card.
- `src/app/workout/activity/` and `src/app/@workout/`: direct and intercepted workout routes.
- `src/features/training/domain/training-retrospective-record.rules.ts` and `src/features/training/data/prisma-training-repository.ts`: retrospective record.
- `prisma/migrations/20261004120000_allow_retrospective_external_activity/`: constraint of the completion times.
- `src/features/schedule/ui/`: schedule panel and creation form.

## Expected behavior

- With an active local draft of the activity in this browser, saving its form is refused with a message, and nothing is sent. Starting never silently overwrites an active draft of another revision.
- When a save is refused by a conflict or cannot be confirmed, the form stays open with the typed values, a message, and a button that reloads.
- Back and Escape in a workout opened inside the app return to the previous page. A direct link returns to the schedule of its date.
- A mobility activity without a session is completed with the retrospective record, without intensity or energy. With a session it does not accept this record.
- The schedule panel has a button that opens the creation form. Opening the panel alone still shows only the tasks.
- Offline behavior does not change: no new screen or write is added.

## Deliverables

- The five fixes, with component tests, and PostgreSQL integration tests for the mobility record.
- A migration that widens `training_day_activity_timestamps_ck` for mobility without a session, with its rollback notes.
- Updates to the product rules and `CHANGELOG.md` in Kaizen.

## Subtasks

- [x] Write the tests and see them fail without the fixes.
- [x] Protect the draft and the typed values of the activity form.
- [x] Return from a workout to the previous page.
- [x] Complete a mobility activity without a session.
- [x] Create an activity from the schedule panel.
- [x] Run the gates, check the scenarios in a browser, and get an independent review.

## Validation

- `pnpm run ci` passes in CI, with the PostgreSQL integration tests.
- The new tests fail without the fixes and pass with them.
- Each scenario of the acceptance criteria is checked in a browser.

## Acceptance criteria

- [x] Editing an activity with a workout in progress in this browser is refused, the typed sets remain, and starting over them asks for confirmation.
- [x] After a failed save, the form is open with the typed values and offers to reload.
- [x] Back in a workout started from a plan returns to the plan.
- [x] A mobility activity without a session is completed from the grid and from the list.
- [x] An activity is created using only the keyboard.

## Out of scope

- Moving a local draft to a new date or revision.
- Drafts of a workout started in another browser.
- Storing a mobility activity with a session: `training_day_activity_definition_ck` refuses it, so its execution cannot be saved today.
- The other findings of the sweep.

## Result

Done on 2026-12-24: [Kaizen PR #141](https://github.com/fradelli/nextjs-kaizen-app/pull/141), squash-merged into `developer` as `62a7f7c`; all seven CI checks passed on the merged head. Planning in playbook PR #153.

- The migration `20261224010000_allow_untimed_mobility_completion` must be applied with `pnpm db:deploy` before this version is used. It ran only on disposable test databases, and its rollback was not run.
- Regression tests for each fix failed before it and passed after it.
- Six temporary scenarios passed in Chromium on the production build with PostgreSQL 18. Creating an activity was checked at desktop and phone widths, the others only at desktop width. The confirmation before starting over stored sets has only component tests.
- The browser run found two defects of the day list, fixed here: an empty checkbox that was almost invisible, and a dialog lost when opened while the list loaded.
- An independent agent review asked for changes, then approved the final behavior.
- Still open, with no task: a mobility activity with a session cannot be stored, as described in Out of scope.
