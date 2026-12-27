---
id: KZ-E06-T45
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add deleting a completed workout

## Objective

Let a user delete a completed workout that was recorded by mistake.

## Decisions

- 2026-12-27, owner: approved in Q-23 of the training rules review.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/05-execution.md` — EXE-14.
- `src/features/training/data/prisma-training-repository.ts` — `deleteTrainingActivity`.
- `src/features/training/data/read-training-exercise-history.ts` — history without deleted workouts.
- `src/features/training/ui/components/training-day-page/components/training-activity-delete-form/training-activity-delete-form.tsx` — the confirmation.

## Expected behavior

- Deleting asks for confirmation and says that the workout leaves history.
- The workout is hidden, and its rows stay in the database.
- A running or paused workout must be finished or discarded first.

## Deliverables

- Deletion of completed activities on the server and on the screen.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Accept completed activities in `deleteTrainingActivity`.
- [ ] Change the confirmation text for a completed workout.
- [ ] Add tests and the CHANGELOG entry.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] A deleted workout no longer appears in the schedule, in history, or in "Anterior".
- [ ] The program does not project the deleted workout again on that date.
- [ ] Deleting a running workout is refused.

## Result

Not started.
