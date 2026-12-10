---
id: KZ-E14-T07
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03, KZ-E14-T06]
---

# Open the workouts of today and tomorrow offline

## Objective

Open the workouts of today and tomorrow without a connection, even when the user did not open them before.

## Context

- Kaizen has no accounts yet. [KZ-E17-T06](../E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) defines the account rules of stored workouts and drafts.

## Decisions

- 2026-11-30, owner: the device keeps the full workouts of today and tomorrow.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — rows of the workout page and of its overlay.
- `src/app/workout/activity/[occurrenceKey]/page.tsx` — workout page.
- `src/app/@workout/(.)workout/activity/[occurrenceKey]/page.tsx` — overlay of the same workout.
- `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.ts` — running workout in `localStorage`.
- `src/features/training/ui/components/active-training-bar/active-training-bar.tsx` — link to the running workout.
- The device store from KZ-E14-T06.

## Expected behavior

- Offline, a workout of today or tomorrow opens with its full prescription, from the page or from the overlay, with the date and time of the data.
- Offline, sets, load, timer, and pauses work, and the running workout is restored after the app closes.
- Offline, a workout that is not on the device shows an offline notice.

## Deliverables

- The workouts of today and tomorrow in the device store, updated while the app is online.
- The workout page and the overlay drawn from the device store when the network fails.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Store the workouts of today and tomorrow, in `America/Sao_Paulo`, when the schedule loads online.
- [ ] Draw the workout page and the overlay from the store.
- [ ] Remove workouts older than yesterday from the store, except one with a running draft.
- [ ] Check whether a workout draft survives seven days without use in an installed iPhone app, and record the result.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Unit tests cover the date change at midnight in `America/Sao_Paulo` and a workout that is not on the device.
- In airplane mode, on an Android phone and an iPhone, a workout of today that was never opened starts and records sets.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] In airplane mode, a workout of today and one of tomorrow open with every exercise and set, without a previous visit.
- [ ] A running workout is restored after the app is closed and opened in airplane mode.
- [ ] A workout that is not on the device shows the offline notice.
- [ ] The task `Result` states whether the draft survived seven days in an installed iPhone app.

## Out of scope

- Finishing a workout offline (KZ-E14-T09).

## Result

Not started.
