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

- Kaizen has Server Actions, one Route Handler, and Prisma repositories in the Next.js app.
- KZ-E07 has no finished task. Its tasks describe Prisma and Server Actions.

## Decisions

- 2026-11-30, owner: nutrition starts in C#, then the schedule moves, then workouts.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — architecture and database ownership.
- `fradelli/nextjs-kaizen-app: prisma/models/` — tables and relations between areas.
- `fradelli/nextjs-kaizen-app: src/features/schedule/` and `fradelli/nextjs-kaizen-app: src/features/training/` — rules, transactions, and tests to move.
- `fradelli/nextjs-kaizen-app: src/features/plan-definition-import/` — imports that write nutrition and workout tables.
- `projects/kaizen/epics/E07-nutrition-execution/` — nutrition tasks to rewrite.
- `projects/kaizen/epics/E12-code-health/` — open tasks on code that moves.
- `projects/kaizen/epics/E14-progressive-web-app/` — queued writes that call use cases.

## Deliverables

- Migration tasks in `projects/kaizen/epics/E16-backend-migration/`, in the project index and in the epic `Order` table.
- KZ-E07 tasks that build nutrition in the C# API.
- A list, in the epic README, of the KZ-E12 tasks to keep, move, or cancel.
- `README.md` with the API repository in the projects table.

## Subtasks

- [ ] Map the tables, transactions, database functions, and imports of each area.
- [ ] Define how each area changes its writer at once, with rollback and no table written by two backends.
- [ ] Define how transactions that cross areas work while only one area has moved.
- [ ] Create the API task and the web task of each area, one per repository.
- [ ] Rewrite the KZ-E07 tasks and their dependencies.
- [ ] Classify the open KZ-E12 tasks.
- [ ] Create the final task that removes Prisma from the Next.js app.
- [ ] Ask the owner for the priority of each new task.

## Validation

- `npm run roadmap:check` passes.
- Inspect the tasks: every Prisma model belongs to exactly one area, and every area has a cutover task.

## Acceptance criteria

- [ ] Every Prisma model appears in exactly one migration task.
- [ ] Every cutover task names its validation and its rollback.
- [ ] No open KZ-E07 task adds a Prisma repository or a nutrition rule to the Next.js app.
- [ ] Every open KZ-E12 task is listed as keep, move, or cancel.

## Out of scope

- Application code.

## Result

Not started.
