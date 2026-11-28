---
id: PB-E02-T06
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [KZ-E14-T01]
---

# Create the progressive web app standard

## Objective

Give every Fradelli web app one set of rules for offline behavior, service workers, and push notifications, so new features are designed offline from the start.

## Context

- 2026-11-28, owner: Kaizen and Suna become progressive web apps ([KZ-E14](../../../kaizen/epics/E14-progressive-web-app/README.md) and [SU-E01](../../../suna/epics/E01-progressive-web-app/README.md)), and features still to be built must consider offline use.
- The Kaizen offline map from KZ-E14-T01 is the first real classification; the standard generalizes it.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/plans/pwa/OFFLINE-MAP.md` — classes, idempotency keys, and conflict rules.
- `projects/kaizen/epics/E14-progressive-web-app/T03-add-service-worker.md` and `T04-subscribe-to-push.md` — service worker and push decisions.
- `standards/general/writing.md` — how rules are written.
- `templates/TASK-TEMPLATE.md` — where the offline line is added.

## Deliverables

- `standards/general/progressive-web-apps.md` with the offline classes, the rule that every task that adds or changes a screen or a write states its offline behavior in `Expected behavior`, the service worker tool and cache rules, and the push consent rules.
- A comment in `templates/TASK-TEMPLATE.md` that asks for the offline line.
- A link to the standard in `standards/README.md`.

## Subtasks

- [ ] Write the offline classes and the rule for new tasks.
- [ ] Write the service worker rules: tool, cache versioning, update notice, no authenticated data cached by default.
- [ ] Write the push rules: permission only after a user action, cleanup of expired subscriptions, iOS installed-only limit.
- [ ] Update the task template and `standards/README.md`.
- [ ] Run `npm run roadmap:check`.

## Validation

- `npm run roadmap:check` passes.
- Each rule in the standard is one imperative list item, as `standards/general/writing.md` requires.

## Acceptance criteria

- [ ] `standards/general/progressive-web-apps.md` defines the three offline classes.
- [ ] The standard requires an offline line in `Expected behavior` for every task that adds or changes a screen or a write.
- [ ] `templates/TASK-TEMPLATE.md` asks for the offline line.
- [ ] `standards/README.md` links to the standard.

## Out of scope

- Enforcing the offline line in `roadmap:check`.

## Result

Not started.
