---
id: KZ-E14-T05
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T04]
---

# Send workout reminders

## Objective

Send a push notification before each planned workout to every device the user subscribed.

## Context

- Kaizen runs on a VPS in production, by owner decision of 2026-12-20 ([KZ-E17](../E17-google-sign-in-and-hosting/README.md#decisions)). The scheduler must run there.
- Unknown: how long before the workout the reminder goes out. The owner decides it when the task starts.

## Inputs

- `src/features/schedule/` — planned occurrences and their times.
- `prisma/schema.prisma` — `PushSubscription` from KZ-E14-T04.
- `docs/architecture/TARGET-ARCHITECTURE.md` — where a scheduled job lives in the layers.

## Expected behavior

- Before a planned workout, each subscribed device shows a reminder with the workout name and time, in the user's language.
- A tap opens the workout.
- A workout already started or finished sends no reminder.

## Deliverables

- A scheduled job that finds the workouts due for a reminder and sends one per subscription.
- A record of sent reminders, so a workout never gets two.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Record the reminder lead time decided by the owner in `Decisions`.
- [ ] Pick the scheduler that runs in the production environment from KZ-E08.
- [ ] Add the job, the sent-reminder record, and the localized message.
- [ ] Skip workouts already started or finished.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Unit tests cover the due window, the skip rule, and the no-duplicate rule.
- On the deployed site, a workout planned a few minutes ahead triggers one reminder on an installed phone.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] A planned workout triggers exactly one reminder per subscribed device.
- [ ] A tap on the reminder opens that workout.
- [ ] A started or finished workout sends no reminder.

## Out of scope

- Meal reminders, which wait for KZ-E07.

## Result

Not started.
