---
id: KZ-E05-T10
epic: KZ-E05
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Compare every table in the backup check

## Objective

The backup and restore check fails when any table loses or changes data.

## Context

A sweep of `developer` on 2026-12-21 found that `pnpm db:recovery:check` counts a fixed list of tables, still present on `a9a7ebf`. The schedule, the current training activities, the catalog, and the save receipts are outside the list. The backup itself is complete; the check would not notice their loss.

## Decisions

- 2026-12-24, owner: fix the backup check as the next batch of the sweep. The agent chose the behaviors below from the sweep report.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`a9a7ebf`).

- `docs/operations/BACKUP-AND-RESTORE.md`: flow, report, and failure codes.
- `docs/architecture/TARGET-ARCHITECTURE.md`, sections "Semântica e legibilidade do código" and "Boundaries".
- `src/features/backup-restore-validation/` and `scripts/validate-backup-and-restore.ts`: the check.
- `scripts/seed-catalog.mjs`: catalog load.

## Expected behavior

- The tables come from the database, not from a list in the code.
- Row count and a hash of the whole content of each table are compared between source and restored database.
- A source with an empty table is refused, because the loss of that table would not be noticed.
- A failure caused by tables lists only their names, never their content.

## Deliverables

- The check with synthetic records in every table, unit tests of the rules, and a PostgreSQL integration test of the reading.
- The data file of the check split by responsibility.
- Updates to the runbook and `CHANGELOG.md` in Kaizen.

## Subtasks

- [ ] Write the tests and see the check fail with the current synthetic records.
- [ ] Read and compare every table.
- [ ] Create synthetic records for the tables left out.
- [ ] Run the gates and `pnpm db:recovery:check`, and get an independent review.

## Validation

- `pnpm run ci` and the `Backup restore` job pass in CI.
- With the previous synthetic records, the check fails and names the uncovered tables.

## Acceptance criteria

- [ ] `pnpm db:recovery:check` passes with at least one row in every table of the database.
- [ ] A lost row and a changed value in a table each make the comparison fail and name that table.
- [ ] A table without rows in the source makes the check fail and names it.

## Out of scope

- Production backup, retention, and restore: KZ-E08-T03 and KZ-E08-T04.
- Constraints, indexes, and triggers of the restored database.
- The failure code when `pg_restore` ends early, another finding of the sweep.

## Result

Not started.
