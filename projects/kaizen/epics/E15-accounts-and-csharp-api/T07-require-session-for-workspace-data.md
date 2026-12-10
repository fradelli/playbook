---
id: KZ-E15-T07
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T05, KZ-E15-T06]
---

# Require a session for workspace data

## Objective

Make every read and write of workspace data use the workspace of the signed-in account.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — which pages stay public.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — decision to replace.
- `src/lib/security/workspace.ts` and `src/lib/env/server.ts` — fixed workspace.
- `src/app/workout/training-actions.ts` and `src/app/workout/schedule-actions.ts` — Server Actions.
- `src/app/workout/calendar-day/route.ts` — Route Handler.
- `src/features/training/data/training-queries.ts` and `src/features/training/data/query-training-calendar.ts` — workout reads.
- `src/features/schedule/data/query-calendar-page.ts` and `src/features/schedule/data/query-schedule-day.ts` — schedule reads.

## Deliverables

- A session workspace resolver that replaces `resolveFixedWorkspace` in the application.
- Protection next to the data, in every page, Server Action, and Route Handler that uses workspace data.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` marked as replaced.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] List every use of `resolveFixedWorkspace`, and every entry point that reaches it.
- [ ] Replace the resolver and keep the workout and schedule rules unchanged.
- [ ] Return `401` from Route Handlers and a typed result from Server Actions without a session.
- [ ] Keep what the person typed when the session ends before a write.
- [ ] Remove `PERSONAL_WORKSPACE_ID` from the application runtime.
- [ ] Update the decision documents.

## Validation

- Integration tests with two accounts try to read and change each other's records through every entry point.
- Tests call every Server Action and Route Handler without a session.
- `rg "resolveFixedWorkspace|PERSONAL_WORKSPACE_ID" src` finds no application use.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] Without a session, no entry point returns or changes workspace data.
- [ ] An account cannot read or change the records of another account.
- [ ] The owner finds every previous workout and schedule record after signing in.
- [ ] A session that ends before a write does not erase what the person typed.

## Rollback

Deploy the previous build, which works with the migration of KZ-E15-T05. That build has no access control, so do not use it after a second account has data.

## Result

Cancelled on 2026-12-10 by the owner: Kaizen gets sign-in in the Next.js app first. Replaced by KZ-E17-T05.
