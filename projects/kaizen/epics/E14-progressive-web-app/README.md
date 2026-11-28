# KZ-E14 — Progressive web app

## Expected outcome

Installed Kaizen opens without a connection, keeps every area working offline as far as the offline map allows, and sends workout reminders as push notifications.

## Context

- 2026-11-28, owner: this epic is a priority. Until [PB-E04-T01](../../../playbook/epics/E04-task-priority/T01-add-task-priority.md) adds priority levels, `ACTIVE.md` names it as the next candidate.
- Kaizen has `src/app/manifest.webmanifest` and no service worker. [KZ-E13](../E13-installable-web-app/README.md) makes it installable; this epic adds offline use and push.
- What works offline is not decided yet. KZ-E14-T01 maps every built and planned area first; built areas may need a redesign, and planned areas are designed offline from the start.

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

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`, including the tasks KZ-E14-T02 adds.
- [ ] Installed Kaizen, in airplane mode, opens on an Android phone and an iPhone and shows the areas the map marks as offline.
- [ ] An installed Android phone and an installed iPhone receive a workout reminder.
