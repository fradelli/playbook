---
id: KZ-E17-T06
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T01, KZ-E17-T01]
---

# Add accounts and sessions to the offline map

## Objective

Define what happens to the data kept on a device when the session ends or the account changes.

## Context

- The offline map assumes access without login.
- Queued writes may wait longer than a session lasts.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — sections "Where the data stays", "Shared redesign", and "Owner decisions".
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — API-owned sessions, expiry, and sign-out, from KZ-E15-T01.
- `fradelli/playbook: projects/kaizen/epics/E14-progressive-web-app/` — open tasks that store data, queue writes, or subscribe devices.

## Deliverables

- `docs/plans/pwa/OFFLINE-MAP.md` with the account and session rules, approved by the owner.

## Subtasks

- [ ] Define how each stored item belongs to an account.
- [ ] Define reading and writing when the session expires offline.
- [ ] Define sign-out with writes waiting to sync, and a second account on the same device.
- [ ] Define what happens to the drafts of the fixed workspace.
- [ ] Define cache and write-queue isolation by stable account and workspace. Require an online session check before replay after expiry or account change. Keep auth forms, callbacks, and credentials outside service-worker caches and queues.
- [ ] Define the owner of a push subscription and what sign-out does to it.
- [ ] Define which pages the service worker may store.
- [ ] List the KZ-E14 tasks that each rule changes.

## Validation

- Inspect the map: every item of "Where the data stays" has a rule for expiration, sign-out, and account change.
- The documentation checks of the Kaizen CI pass.

## Acceptance criteria

- [ ] No rule discards a waiting write without the person's confirmation.
- [ ] No rule sends a waiting write to an account other than the one that created it.
- [ ] Every item of "Where the data stays" names its account rule.
- [ ] The map lists the KZ-E14 tasks that each rule changes.

## Out of scope

- Application code and the changes to the KZ-E14 tasks.

## Result

Not started.
