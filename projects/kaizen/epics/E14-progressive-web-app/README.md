# KZ-E14 — Progressive web app

## Expected outcome

Installed Kaizen opens without a connection, keeps every area working offline as far as the offline map allows, and sends workout reminders as push notifications.

## Context

- 2026-11-28, owner: this epic is a priority. Until [PB-E04-T01](../../../playbook/epics/E04-task-priority/T01-add-task-priority.md) adds priority levels, `ACTIVE.md` names it as the next candidate.
- 2026-12-04, owner: this epic and KZ-E13-T02 move to P3. The focus is finishing the features so the app works as soon as possible; feature work may prepare for offline use when it costs little, but does not wait for this epic. KZ-E07-T02 no longer depends on KZ-E14-T08.
- Kaizen has `src/app/manifest.webmanifest` and no service worker. [KZ-E13](../E13-installable-web-app/README.md) makes it installable; this epic adds offline use and push.
- 2026-11-30, owner: `fradelli/nextjs-kaizen-app: docs/plans/pwa/OFFLINE-MAP.md` is approved and says what works offline. KZ-E14-T03 and KZ-E14-T06 to KZ-E14-T11 implement it for the built areas; planned areas are designed offline from the start, in their own tasks.
- 2026-12-01: the map assumes access without login. [KZ-E15](../E15-accounts-and-csharp-api/README.md) adds accounts, [KZ-E15-T09](../E15-accounts-and-csharp-api/T09-add-accounts-to-offline-map.md) adds their rules to the map, and [KZ-E16](../E16-backend-migration/README.md) moves the backend to the C# API. Open decision, recorded in [KZ-E15](../E15-accounts-and-csharp-api/README.md): whether the write queue waits for KZ-E15-T09.
- 2026-12-10, owner: accounts come first from Google sign-in in the Next.js app. [KZ-E17-T06](../E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) replaces KZ-E15-T09.
- Current owner decision: the C# API owns the first account sessions. [KZ-E17-T06](../E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) still owns account and session rules for offline data.

## Scope

- A map of every Kaizen area with its offline behavior.
- Offline expectations in the open Kaizen tasks, and new tasks for each area that changes.
- A service worker with an offline app shell and an update flow.
- Push subscriptions and workout reminders.

## Out of scope

- Meal reminders, which wait for [KZ-E07](../E07-nutrition-execution/README.md).
- Publishing to the App Store or Google Play.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E14-T01](T01-map-offline-areas.md) | — | `docs/plans/pwa/OFFLINE-MAP.md` classifies every route, action, and planned area |
| [KZ-E14-T02](T02-plan-offline-work.md) | KZ-E14-T01 | Open tasks state their offline behavior; each area that changes has a task |
| [KZ-E14-T03](T03-add-service-worker.md) | KZ-E14-T01, KZ-E13-T02 | Installed Kaizen opens offline and updates to new versions |
| [KZ-E14-T04](T04-subscribe-to-push.md) | KZ-E14-T03 | The user can turn push notifications on and off |
| [KZ-E14-T05](T05-send-workout-reminders.md) | KZ-E14-T04 | A planned workout triggers a reminder on the user's devices |
| [KZ-E14-T06](T06-show-schedule-offline.md) | KZ-E14-T03 | The schedule and the task lists open offline with the last data seen |
| [KZ-E14-T07](T07-open-workouts-offline.md) | KZ-E14-T03, KZ-E14-T06 | The workouts of today and tomorrow open offline before they are visited |
| [KZ-E14-T08](T08-queue-offline-writes.md) | KZ-E14-T03, KZ-E14-T06 | Writes made offline wait on the device and are sent when the connection returns |
| [KZ-E14-T09](T09-finish-workouts-offline.md) | KZ-E14-T03, KZ-E14-T07, KZ-E14-T08 | A workout finished offline syncs for up to 7 days |
| [KZ-E14-T10](T10-create-and-check-tasks-offline.md) | KZ-E14-T03, KZ-E14-T06, KZ-E14-T08 | A task can be created and checked offline |
| [KZ-E14-T11](T11-disable-online-only-writes.md) | KZ-E14-T03, KZ-E14-T06, KZ-E14-T07 | Writes that need a connection are disabled offline and keep what was typed |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`, including the tasks KZ-E14-T02 adds.
- [ ] Installed Kaizen, in airplane mode, opens on an Android phone and an iPhone and shows the areas the map marks as offline.
- [ ] An installed Android phone and an installed iPhone receive a workout reminder.
