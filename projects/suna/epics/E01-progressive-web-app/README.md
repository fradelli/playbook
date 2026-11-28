# SU-E01 — Progressive web app

## Expected outcome

Suna installs on phones, opens without a connection as far as its offline map allows, and notifies players through push.

## Context

- 2026-11-28, owner: this epic is a priority. Until [PB-E04-T01](../../../playbook/epics/E04-task-priority/T01-add-task-priority.md) adds priority levels, `ACTIVE.md` names it as the next candidate.
- Most Suna areas are still prototypes or not built. The offline map defines how they are built, instead of redesigning them later.
- Suna has a Next.js frontend (`fradelli/nextjs-suna-app`) and a NestJS API (`fradelli/nestjs-suna-api`), so each task names one of them.
- `SU-E00` stays free for the repository governance that [PB-E01-T03](../../../playbook/epics/E01-project-migration/T03-create-suna-roadmap.md) creates.

## Scope

- A map of every built and planned Suna area with its offline behavior.
- Manifest, icons, and an install hint.
- A service worker with an offline app shell and an update flow.
- Push subscriptions in the API and the frontend.

## Out of scope

- Wiring each product event (open match, booking) to push; the task that builds each event sends it.
- Publishing to the App Store or Google Play.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E01-T01](T01-map-offline-areas.md) | — | `docs/frontend/sandicts-offline-map.md` classifies every built and planned area |
| [SU-E01-T02](T02-plan-offline-work.md) | SU-E01-T01 | Each built area that changes has a task; planned areas carry their offline behavior |
| [SU-E01-T03](T03-make-suna-installable.md) | — | Suna can be added to the home screen and opens without the browser bar |
| [SU-E01-T04](T04-add-service-worker.md) | SU-E01-T01, SU-E01-T03, PB-E02-T06 | Installed Suna opens offline and updates to new versions |
| [SU-E01-T05](T05-store-push-subscriptions.md) | SU-E01-T01 | The API stores subscriptions and sends a notification to a player |
| [SU-E01-T06](T06-subscribe-to-push.md) | SU-E01-T04, SU-E01-T05 | Players turn push notifications on and off |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`, including the tasks SU-E01-T02 adds.
- [ ] Installed Suna, in airplane mode, opens on an Android phone and an iPhone and shows the areas the map marks as offline.
- [ ] A notification sent by the API reaches an installed Android phone and an installed iPhone.
