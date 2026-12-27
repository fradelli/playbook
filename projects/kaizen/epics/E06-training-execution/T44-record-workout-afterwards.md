---
id: KZ-E06-T44
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add recording a workout after it was done

## Objective

Let a user record a workout of the program that was done without the app.

## Decisions

- 2026-12-27, owner: approved in Q-22 of the training rules review.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/05-execution.md` — EXE-05, EXE-07, and EXE-13.
- `src/features/training/domain/training-retrospective-record.rules.ts` — which activities accept a later record.
- `src/features/training/data/prisma-training-repository.ts` — `recordCompletedExternalActivity` and the completion.
- `prisma/migrations/20261224010000_allow_untimed_mobility_completion/migration.sql` — the timestamps check.

## Expected behavior

- The user types the start and end times, the sets, the intensity, and the energy level.
- The date can be today or any past date, and the times cannot be in the future.
- The recorded workout counts in history and in "Anterior" like any other.

## Deliverables

- The form and its Server Action for structured workouts.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Accept a completion with typed times and no clock.
- [ ] Add the form to a workout that was not started.
- [ ] Add tests and the CHANGELOG entry.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] A workout from yesterday can be recorded with its sets without starting the clock.
- [ ] A start or end time in the future is refused.
- [ ] The recorded sets appear in "Anterior" of the next workout with the same exercise.

## Result

Not started.
