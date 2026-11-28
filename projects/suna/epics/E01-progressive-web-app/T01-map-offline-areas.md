---
id: SU-E01-T01
epic: SU-E01
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Map every Suna area for offline use

## Objective

Decide, area by area, what Suna does without a connection and which events notify a player, for the areas already built and the areas still planned.

## Context

- Built routes live under `src/app/(public)`, `(player)`, and `(organization)`; most are prototypes.
- The API exposes only `auth` and `players` today, so most writes are still planned.
- Bookings and payments depend on live availability, so they are likely `online-only`; this is a proposal, not a decision.

## Decisions

- 2026-11-28, owner: the map covers built areas and planned areas; planned areas are designed offline from the start.

## Inputs

- `src/app/` — every `page.tsx` under `(public)`, `(player)`, and `(organization)`.
- `docs/frontend/sandicts-mvp-screens-spec.md` and `docs/frontend/sandicts-page-functional-spec.md` — planned screens and their data.
- `docs/frontend/sandicts-local-ui-state.md` — state already kept in the browser.
- `fradelli/playbook: docs/product/sandicts-mvp-functional-spec.md` — planned journeys and writes.
- `fradelli/playbook: docs/product/sandicts-open-match-model.md` — open match events that may notify a player.

## Deliverables

- `docs/frontend/sandicts-offline-map.md` with one row per built route and per planned screen: what it reads, what it writes, its class, and the redesign a built area needs.
- In the same file, a list of events proposed for push, with who receives each one.

## Subtasks

- [ ] Use the three classes of the shared standard when it exists; until then `online-only`, `read offline` (last data seen, marked as possibly stale), and `write offline` (queued, then synced).
- [ ] List every built route and every planned screen from the specs.
- [ ] Propose a class for each row and, for each `write offline` row, its idempotency key and conflict rule.
- [ ] List the events proposed for push and their receivers.
- [ ] Review the classes and the events with the owner and record the decision date in the map.

## Validation

- Every `page.tsx` under `src/app/(public)`, `(player)`, and `(organization)` appears in the map (compare with `rg --files -g page.tsx src/app`).
- Every screen of `docs/frontend/sandicts-mvp-screens-spec.md` appears in the map.

## Acceptance criteria

- [ ] `docs/frontend/sandicts-offline-map.md` has a row for every built route and every planned MVP screen.
- [ ] Every `write offline` row names its idempotency key and its conflict rule.
- [ ] The map lists the push events and the receiver of each one.
- [ ] The map records the date the owner approved the classes and the events.

## Out of scope

- Writing code and changing roadmap tasks.
- Prototype routes under `src/app/(prototype)`.

## Result

Not started.
