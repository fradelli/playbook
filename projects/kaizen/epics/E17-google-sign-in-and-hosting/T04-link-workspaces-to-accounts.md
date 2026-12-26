---
id: KZ-E17-T04
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T03, KZ-E17-T07]
---

# Link workspaces to accounts

## Objective

Resolve the workspace of an account on the server, give each new account an empty workspace, and keep the existing records with the owner's account.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — stable account ID and verified owner binding, from KZ-E15-T01.
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` — what a new account starts with, from KZ-E17-T07.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — the fixed workspace that exists today.
- `prisma/models/platform.prisma` and `prisma/migrations/` — Prisma-owned workspace and membership data.
- `src/lib/security/workspace.ts` and `src/lib/env/server.ts` — fixed workspace resolution.

## Deliverables

- A migration that links each workspace to one account.
- A server-only resolver that returns the workspace of the signed-in account.
- An empty workspace, with its system tags, created on the first sign-in of a new account.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the link between workspace and the stable C# account ID, with uniqueness constraints. Keep membership and workspace writes in Next.js during this phase.
- [ ] Before the cutover, confirm with a read-only query that the target database has no account table outside `auth` and exactly one workspace. Stop if it does not.
- [ ] Bind the existing workspace to the verified owner explicitly, before the web app provisions workspaces, so that the owner never receives an empty one. Use the approved trusted owner identity, preserve record and workspace IDs, and keep this operation idempotent.
- [ ] Provision an empty workspace for each other verified account once. Make the first protected request retry safely if account creation succeeded and workspace creation failed.
- [ ] Add the resolver without changing the callers yet.
- [ ] Test the migration on a copy of the current data.

## Validation

- An integration test applies the migration on the current schema and keeps every workout and schedule record.
- Integration tests sign in two new accounts and get two different workspaces.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] After the migration, every workspace belongs to exactly one account.
- [ ] The owner's account resolves the workspace that holds the records created before this task.
- [ ] Concurrent requests and different linked methods for one account resolve one workspace. A failed provisioning request grants no access to existing data.

## Out of scope

- Replacing the fixed workspace in pages and actions: KZ-E17-T05.

## Rollback

Keep the additive membership schema. In isolated testing before KZ-E17-T05 enables account access, restore the preceding build to exercise the rollback. Once protected access is enabled or additional accounts have workspace data, use a build that enforces authorization or close protected routes during recovery.

## Result

Not started.
