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

- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — how the owner's account is recognized, from KZ-E17-T01.
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` — what a new account starts with, from KZ-E17-T07.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — the fixed workspace that exists today.
- `prisma/schema.prisma` and `prisma/migrations/` — workspace and account tables.
- `src/lib/security/workspace.ts` and `src/lib/env/server.ts` — fixed workspace resolution.

## Deliverables

- A migration that links each workspace to one account.
- A server-only resolver that returns the workspace of the signed-in account.
- An empty workspace, with its system tags, created on the first sign-in of a new account.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the link between workspace and account, with an index.
- [ ] Assign the existing workspace to the owner's account, as KZ-E17-T01 defines.
- [ ] Create the workspace of a new account on its first sign-in, once.
- [ ] Add the resolver without changing the callers yet.
- [ ] Test the migration on a copy of the current data.

## Validation

- An integration test applies the migration on the current schema and keeps every workout and schedule record.
- Integration tests sign in two new accounts and get two different workspaces.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] After the migration, every workspace belongs to exactly one account.
- [ ] The owner's account resolves the workspace that holds the records created before this task.
- [ ] Two sign-ins of the same new account create one workspace.

## Out of scope

- Replacing the fixed workspace in pages and actions: KZ-E17-T05.

## Rollback

Deploy the previous build. The new column is unused by it, so the migration does not need to be reverted.

## Result

Not started.
