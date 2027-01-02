---
id: KZ-E12-T43
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remove the unused history tables of the schedule

## Objective

Keep each schedule fact only in its current row, without the four history tables that no screen reads.

## Context

- Found in the audit of the database tables of 2027-01-01, on `7c2275b`.
- `agenda_activity_revision`, `todo_revision`, and `todo_reservation_revision` receive a JSON copy of the row at each save. No code in `src/` reads them.
- `todo_placement_version` receives a row when a task is created or changes list. Only the schedule writers read it, to fill `todo_reservation.placement_version_id`, which no screen reads. The reservation already stores its color, and the task already stores its list.
- The four tables were empty in the local database `kaizen_local` on 2027-01-01. The rows of other databases are unknown.
- `placement_version_id` is required today, so the app cannot stop writing it before the column accepts empty.
- KZ-E11-T09 and KZ-E12-T18 touch the same models. Finishing this task first avoids an index and an Undo built on tables that leave.

## Decisions

- 2027-01-01, owner: the old history of the schedule is not kept, and the four tables can leave. This replaces the daily history that the schedule proposal of 2026-11-17 planned.
- 2027-01-01, owner: the task follows the fast track, so it starts before its planning pull request merges.

## Authorization

- 2027-01-02, owner: approved the drop in the main local database, after the row count and the backup.
- Dropping the tables and the column in a database with the owner's data needs the owner's approval when the task runs, after the row count and the backup.

## Inputs

- `prisma/models/agenda.prisma` — the four models and `TodoReservation`.
- `prisma/models/platform.prisma` — the relations of `Workspace`.
- `src/features/schedule/data/schedule-history.ts` — the only writer of the three revision tables.
- `src/features/schedule/data/schedule-todo-placement-writer.ts` — creates placements and moves tasks between lists.
- `src/features/schedule/data/schedule-todo-writer.ts`, `schedule-list-writer.ts`, and `schedule-reservation-writer.ts` — the other uses of the placement.
- `docs/architecture/AGENDA-TABELAS-E-CONSULTAS-PROPOSTAS.md` — the tables section and the review points "Cor histórica", "Conclusão histórica", and "Histórico diário".
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` — the rows of the four tables.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Transações e concorrência" and "Migrations".
- `tests/integration/` and `tests/browser/schedule-interactions.e2e.ts` — checks and fixtures that use the four tables.

## Deliverables

- First pull request: a migration that lets `placement_version_id` be empty, and the schedule code without any use of the four tables.
- Second pull request: a migration that drops the four tables and `placement_version_id`.
- The schedule proposal and the account data map updated with the decision, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Count the rows of the four tables in each database that the migrations will change, and report them to the owner.
- [x] Release the column, and remove the writers, `schedule-history.ts`, and the placement reads.
- [x] Replace the tests that count history rows with tests of the current row.
- [x] Get the approval, back up, and drop the tables and the column.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass in both pull requests.
- On a throwaway database with rows in the four tables, both migrations run, and the rows of `agenda_activity`, `todo`, and `todo_reservation` are equal before and after, except for the dropped column.
- On that database, the build from before the first pull request creates and moves a task after the first migration.

## Acceptance criteria

- [x] No code in `src/` and no model in `prisma/models/` names the four tables or `placement_version_id`.
- [x] Integration tests prove that a task that changes list keeps the color of its past reservations and gives its future ones the color of the new list.
- [x] An integration test proves that two saves from the same `revision` still produce one saved change and one conflict.
- [x] Each changed database has its row count, its backup, and the owner's approval recorded in `Result`.

## Out of scope

- The `revision` column of each row, which detects conflicts, stays.
- `agenda_mutation_receipt`, which answers repeated commands, stays.

## Rollback

Before the second migration, stop the new build, run the block below, and then start the previous build. The previous build cannot schedule a task that has no row in `todo_placement_version`, and the new build creates tasks without one. After the second migration, restore the four tables and the column from the backup first.

```sql
BEGIN;
INSERT INTO todo_placement_version (workspace_id, todo_id, list_id, color_key, effective_from)
SELECT t.workspace_id, t.id, t.list_id, l.color_key, now()
FROM todo t JOIN todo_list l ON l.workspace_id = t.workspace_id AND l.id = t.list_id
WHERE t.list_id IS DISTINCT FROM (
  SELECT p.list_id FROM todo_placement_version p
  WHERE p.workspace_id = t.workspace_id AND p.todo_id = t.id
  ORDER BY p.effective_from DESC LIMIT 1);
UPDATE todo_reservation r SET placement_version_id = (
  SELECT p.id FROM todo_placement_version p
  WHERE p.workspace_id = r.workspace_id AND p.todo_id = r.todo_id
  ORDER BY p.effective_from DESC LIMIT 1)
WHERE r.placement_version_id IS NULL;
ALTER TABLE todo_reservation ALTER COLUMN placement_version_id SET NOT NULL;
COMMIT;
```

## Result

Done. The schedule keeps each fact only in its current row.

- **Code:** [Kaizen PR #180](https://github.com/fradelli/nextjs-kaizen-app/pull/180) (`4f3502a`) stops the writes, and [PR #183](https://github.com/fradelli/nextjs-kaizen-app/pull/183) (`3be8714`) drops the tables and the column. The 7 CI checks passed on both.
- **Main local database (`kaizen-database-1`), 2027-01-02:** the four tables had 32 rows: 8 in `todo_placement_version`, 5 in `agenda_activity_revision`, 16 in `todo_revision`, and 3 in `todo_reservation_revision`. The backup `kaizen_local-20270102-before-KZ-E12-T43.dump`, kept outside the repositories, was restored and migrated in a throwaway database first. After the owner's approval, its 5 pending migrations ran, and the data of the other 45 tables stayed equal.
- **Order for any other database:** back up, stop the app, run the migrations, and start a build that includes PR #183. Earlier builds fail with `P2022` after the second migration.

**Not changed.** The preview database `kz-t52-preview-3127` still has the four tables, all empty, and waits for 5 migrations.

**Not checked.** The app was not opened on the main database after the migration. `pnpm test:browser` does not pass in one run: the schedule tests passed only with a 700 ms pause before a task is dragged, and "the preview shows the final place, beside or inside, before the drop" fails, also without these changes.
