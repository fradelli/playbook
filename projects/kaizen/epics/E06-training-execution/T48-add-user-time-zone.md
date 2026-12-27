---
id: KZ-E06-T48
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T04]
---

# Add a time zone to each user

## Objective

Use the time zone of the user for every date and time, with America/Sao_Paulo as the default.

## Context

- America/Sao_Paulo is fixed in several files of the workout, nutrition, and schedule code. KZ-E11-T09 also adds a time zone to schedule activities.

## Decisions

- 2026-12-27, owner: approved in Q-24 of the training rules review.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/05-execution.md` — EXE-17.
- `src/features/training/domain/training-edit-window.ts` — `readTrainingClock`.
- `src/features/training/application/resolve-training-day-date.ts` — a second copy of the time zone.
- `src/features/nutrition/domain/nutrition-civil-date.ts` — the date of the diet.
- `src/features/schedule/domain/schedule-time.ts` — the schedule.

## Expected behavior

- An existing account keeps America/Sao_Paulo.
- Changing the time zone does not change the date of a recorded workout or meal.

## Deliverables

- The stored setting, its screen, and one function that reads it.
- The fixed copies removed from the app.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Define where the setting is shown.
- [ ] List every fixed copy with `rg "America/Sao_Paulo" src`.
- [ ] Replace the copies, and add tests with a second time zone.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] At the same moment, two accounts in different time zones each see their own current date.
- [ ] Changing the setting leaves the dates of recorded workouts and meals unchanged.
- [ ] Only the default value names America/Sao_Paulo in the app code.

## Result

Not started.
