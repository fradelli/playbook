---
id: KZ-E14-T01
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Map every Kaizen area for offline use

## Objective

Decide, area by area, what Kaizen does without a connection, for the parts already built and the parts still planned.

## Context

- Kaizen reads and writes through Server Actions in `src/app/workout/schedule-actions.ts` and `src/app/workout/training-actions.ts`; a Server Action needs the network.
- The typical offline moment is recording a workout at a gym with no signal.
- Built areas were designed online-only. Some may need a redesign, for example a local write queue with an idempotency key, before they can work offline.

## Decisions

- 2026-11-28, owner: the map covers built areas and planned areas; planned areas are designed offline from the start.

## Inputs

- `src/app/` — every `page.tsx`: `/`, `/workout`, `/workout/activity/[occurrenceKey]`, `/nutrition`, and `/foundations`, plus the `@workout` parallel route.
- `src/app/workout/schedule-actions.ts` and `src/app/workout/training-actions.ts` — every write.
- `src/features/` — data reads behind each page.
- `docs/architecture/TARGET-ARCHITECTURE.md` and `docs/architecture/DATA-MODEL.md` — layers and entities each write touches.
- `docs/product/P0.md` — the user journeys.
- `fradelli/playbook: projects/kaizen/README.md` — open tasks, in particular [KZ-E07](../E07-nutrition-execution/README.md), [KZ-E09](../E09-future-evolution/README.md), and [KZ-E11](../E11-schedule-evolution/README.md).

## Deliverables

- `docs/plans/pwa/OFFLINE-MAP.md` with one row per route, write action, and planned area: what it reads, what it writes, its class, and the redesign it needs.
- In the same file, the conflict rule for each write that can happen offline.

## Subtasks

- [ ] Define three classes in the map: `online-only`, `read offline` (last data seen, marked as possibly stale), and `write offline` (queued, then synced).
- [ ] List every route and every exported action, with what it reads and writes.
- [ ] List every open task in KZ-E07, KZ-E09, and KZ-E11 that adds a screen or a write.
- [ ] Propose a class for each row and the redesign a built area needs.
- [ ] For each `write offline` row, state the idempotency key and what wins when the server data changed meanwhile.
- [ ] Review the classes with the owner and record the decision date in the map.

## Validation

- Every `page.tsx` under `src/app/` and every exported function in `src/app/**/*-actions.ts` appears in the map (compare with `rg --files -g page.tsx src/app` and `rg "^export async function" src/app`).
- Every row has a class and every `write offline` row has an idempotency key and a conflict rule.

## Acceptance criteria

- [ ] `docs/plans/pwa/OFFLINE-MAP.md` has a row for every route and every exported action.
- [ ] Every open task of KZ-E07, KZ-E09, and KZ-E11 that adds a screen or a write appears in the map.
- [ ] Every `write offline` row names its idempotency key and its conflict rule.
- [ ] The map records the date the owner approved the classes.

## Out of scope

- Writing code; KZ-E14-T03 and the tasks from KZ-E14-T02 implement the map.
- Changing roadmap tasks; KZ-E14-T02 does it in the playbook.

## Result

Not started.
