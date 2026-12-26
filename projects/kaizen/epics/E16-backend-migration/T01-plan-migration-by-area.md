---
id: KZ-E16-T01
epic: KZ-E16
project: kaizen
repository: fradelli/playbook
depends_on: [KZ-E15-T01]
---

# Plan the backend migration by area

## Objective

Turn the approved C# API architecture into migration tasks for every Kaizen area.

## Context

- Kaizen runs its product modules through Server Actions, Route Handlers, and Prisma repositories in Next.js during the Auth phase.
- KZ-E07 already delivers nutrition behavior. Capture its current routes, rules, data, and tests as parity evidence.

## Decisions

- Follow the [epic decisions](README.md#decisions). Move existing nutrition first after Auth, then schedule and workouts, and use the delivered Next.js behavior as the parity baseline.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — architecture and database ownership.
- `fradelli/nextjs-kaizen-app: prisma/models/` — inventory `nutrition.prisma`, `agenda.prisma`, `training.prisma`, `platform.prisma`, and `catalog.prisma`, including their relations.
- `fradelli/nextjs-kaizen-app: src/features/schedule/` and `fradelli/nextjs-kaizen-app: src/features/training/` — rules, transactions, and tests to move.
- `fradelli/nextjs-kaizen-app: src/features/plan-definition-import/` — imports that write nutrition and workout tables.
- `projects/kaizen/epics/E07-nutrition-execution/` — completed evidence and open nutrition dependencies.
- `projects/kaizen/epics/E12-code-health/` — open tasks on code that moves.
- `projects/kaizen/epics/E14-progressive-web-app/` — queued writes that call use cases.

## Deliverables

- Migration tasks in `projects/kaizen/epics/E16-backend-migration/`, in the project index and in the epic `Order` table.
- One migration dossier each for nutrition, schedule and workouts, with a table and writer inventory, approved order, integration boundary, and rollback gate.
- A list, in the epic README, of the KZ-E12 tasks to keep, move, or cancel.
- `README.md` with the API repository in the projects table.

## Subtasks

- [ ] Use `map-backend-feature` per area to capture current endpoints, Server Actions, queries, records, ownership, transactions, catalogs, imports, and invariants. Include the Auth stable account ID and server-resolved workspace at every boundary.
- [ ] Use `plan-backend-migration` to define additive schema changes, backfill and row-level reconciliation, a read-only parity stage if useful, a single writer handoff, and a rollback that accounts for writes after cutover.
- [ ] Define how cross-area operations coordinate while only one area has moved. Keep the Prisma writer until the relevant module passes parity, data and authorization checks.
- [ ] Before the first nutrition cutover, position workspace and membership in `platform.prisma` and the exercise catalog in `catalog.prisma` in the dependency graph. Name the writer and API or use-case boundary for each phase. If a module needs to move either writer, add its cutover as a prerequisite. Otherwise prove the retained boundary preserves IDs and ownership.
- [ ] Create separate API and web tasks for each area. Put a verifiable cutover gate after Auth works and after any earlier module required for its transactions.
- [ ] Keep completed KZ-E07 results as evidence. Change only open work whose owner or dependencies change.
- [ ] Classify the open KZ-E12 tasks.
- [ ] Create the final removal task after all writes, reads, background jobs and imports have a verified API owner.
- [ ] Ask the owner for the priority of each new task.

## Validation

- `npm run roadmap:check` passes.
- Review one cross-area transaction, concurrent writes at cutover, a revoked account, pending offline work, and a rollback after the first C# write.

## Acceptance criteria

- [ ] Each model has a named owner and writer for every phase, and each module has parity, reconciliation, cutover and rollback criteria.
- [ ] The nutrition cutover names verified Auth and the workspace, membership and catalog prerequisites. The cutover proves stable IDs and ownership at each retained or migrated boundary.
- [ ] The plan separates completed nutrition behavior from remaining migration work.
- [ ] Every open KZ-E12 task is listed as keep, move, or cancel.

## Out of scope

- Application code.

## Result

Not started.
