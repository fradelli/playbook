# KZ-E16 — Backend migration to C#

## Expected outcome

Every Kaizen area reads and writes through the C# API, and the Next.js app no longer accesses the database.

## Decisions

- 2026-11-30, owner: migrate gradually, after authentication, in the same API.
- 2026-11-30, owner: the order is nutrition, which starts in C#, then the schedule, then workouts. The nutrition starting point was replaced on 2026-12-25.
- 2026-11-30, owner: the work of this epic is `P2`. Replaced on 2026-12-10.
- 2026-12-10, owner: the work of this epic moves to `P3`; Kaizen keeps its current Next.js stack for now, and Suna migrates to C# first.
- 2026-12-25, owner: the new Kaizen API starts with authentication and product features migrate afterward. Nutrition moves first using the delivered Next.js behavior as the parity baseline, followed by schedule and workouts. This replaces starting nutrition in C#.

## Scope

- A phased migration plan and implementation tasks for the same Kaizen API after Auth, with one writer per table and a rollback gate per module.
- Nutrition, the schedule, workouts, workspaces, and the catalog imports.

## Out of scope

- Authentication: [KZ-E15](../E15-accounts-and-csharp-api/README.md).
- The Suna API.
- New product behavior.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E16-T01](T01-plan-migration-by-area.md) | KZ-E15-T01 | Each area has approved migration tasks |

KZ-E16-T01 adds the migration tasks. Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`, including the tasks KZ-E16-T01 adds.
- [ ] Every table has one writer, the C# API.
- [ ] The Next.js app has no Prisma dependency.
