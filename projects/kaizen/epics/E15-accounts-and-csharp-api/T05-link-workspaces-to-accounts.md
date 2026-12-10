---
id: KZ-E15-T05
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T01]
---

# Link workspaces to accounts

## Objective

Resolve the workspace of an account on the server without changing existing records.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — database ownership and how a new account gets a workspace.
- `prisma/models/platform.prisma` — `Workspace`.
- `src/lib/security/workspace.ts` — fixed workspace resolution.
- `scripts/ensure-fixed-workspace.ts` — creation of the fixed workspace.
- `docs/operations/BACKUP-AND-RESTORE.md` — backup before the migration.

## Deliverables

- A workspace membership model keyed by the account ID of the API, and its migration.
- A server-only function that resolves the workspace of an account.
- A command that links the existing workspace to the owner's account, with its procedure under `docs/operations/`.

## Subtasks

- [ ] Add the membership model and the migration.
- [ ] Create the workspace of a new account in one transaction.
- [ ] Add the link command, which can run twice with the same result.
- [ ] Keep the fixed workspace in use until KZ-E15-T07.

## Validation

- Integration tests cover an existing account, a new account, two simultaneous first accesses, and an account without permission.
- In a restored copy of the local database, the row count of each operational table is the same before and after the link command.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm test:integration` pass.

## Acceptance criteria

- [ ] Two simultaneous first accesses of one account create one workspace.
- [ ] The link command gives the existing workspace to one account and refuses a second one.
- [ ] No operational record changes its `workspace_id`.
- [ ] The client cannot choose the workspace.

## Out of scope

- Workspaces shared by several accounts.

## Rollback

Remove the memberships. The fixed workspace keeps working until KZ-E15-T07.

## Result

Cancelled on 2026-12-10 by the owner: Kaizen gets sign-in in the Next.js app first. Replaced by KZ-E17-T04.
