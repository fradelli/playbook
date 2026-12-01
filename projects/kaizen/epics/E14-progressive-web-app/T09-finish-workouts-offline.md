---
id: KZ-E14-T09
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03, KZ-E14-T07, KZ-E14-T08]
---

# Finish workouts offline

## Objective

Finish a workout, or record one already done, without a connection and sync it for up to 7 days.

## Decisions

- 2026-11-30, owner: for queued writes, the server checks the execution window against `completionRequestedAt`, with a 7-day limit.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — rows `controlTrainingActivityAction`, `complete` and `record_completed`.
- `src/app/workout/training-actions.ts` — `controlTrainingActivityAction`.
- `src/features/training/domain/training-edit-window.ts` — execution window of today and yesterday.
- `src/features/training/data/prisma-training-repository.ts` — `completeTrainingActivityFromDraft` and `record_completed`.
- `src/features/training/ui/hooks/use-training-activity-completion-draft/use-training-activity-completion-draft.ts` — feedback in `sessionStorage`.
- `src/features/training/ui/lib/training-activity-completion-draft/training-activity-completion-draft.ts` — completion draft.
- `src/features/training/ui/components/training-day-page/components/training-activity-controls/training-activity-controls.tsx` — finish and retrospective controls.

## Expected behavior

- Offline, finishing a workout and recording one already done, for example footvolley, go to the queue and show "waiting to sync".
- The feedback typed when finishing is restored after the app closes.
- When the server already has a different completion, the server wins. The draft stays, and the user discards it or opens the saved workout.
- When a retrospective record was already completed elsewhere, the queued record is dropped and the saved one is shown.

## Deliverables

- `complete` and `record_completed` accepted by the queue.
- A receipt for workout writes, with its migration when the schema changes.
- The 7-day window for queued writes; direct writes keep today and yesterday.
- The feedback stored with the workout draft.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Store the feedback with the workout draft and migrate a feedback still in `sessionStorage`.
- [ ] Add the receipt, so that a replay of `record_completed` returns the first result.
- [ ] Apply the 7-day window to queued writes and reject a `completionRequestedAt` in the future.
- [ ] Send `complete` and `record_completed` through the queue and handle both conflict rules.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Integration tests cover a replay, day 7, day 8, a date in the future, and a workout completed on another device.
- In airplane mode, on an Android phone and an iPhone, a finished workout syncs after the connection returns.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] A workout finished offline on Friday and synced on Sunday is saved with the Friday date.
- [ ] A queued completion older than 7 days, or with a date in the future, is rejected and stays on the device.
- [ ] A replay of `record_completed` returns the first result and creates no second execution.
- [ ] The feedback is restored after the app is closed and opened offline.

## Out of scope

- `update_feedback` and edits of a finished workout, which stay `online-only`.

## Risks

- The device clock sets `completionRequestedAt`. The server limits it to the last 7 days and rejects the future, but cannot prove it inside that range.

## Result

Not started.
