---
id: KZ-E17-T05
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T03, KZ-E17-T04]
---

# Require a session for workspace data

## Objective

Make every read and write of workspace data use the workspace of the signed-in account.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — public routes, API session verification, and failure behavior.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — decision to replace.
- `src/lib/security/workspace.ts` and `src/lib/env/server.ts` — fixed workspace.
- `src/app/workout/training-actions.ts` and `src/app/workout/schedule-actions.ts` — Server Actions.
- `src/app/plans/training-plan-actions.ts`, `src/app/plans/training-start-actions.ts`, `src/app/plans/nutrition/nutrition-plan-actions.ts`, and `src/app/nutrition/nutrition-day-actions.ts` — plan and nutrition Server Actions.
- `src/app/workout/calendar-day/route.ts` — Route Handler.
- `src/features/training/data/training-queries.ts` and `src/features/training/data/query-training-calendar.ts` — workout reads.
- `src/features/schedule/data/query-calendar-page.ts` and `src/features/schedule/data/query-schedule-day.ts` — schedule reads.
- `src/features/nutrition/data/nutrition-day-queries.ts` and `src/features/nutrition/data/nutrition-plan-queries.ts` — nutrition reads.

## Deliverables

- The session workspace resolver of KZ-E17-T04 in place of `resolveFixedWorkspace` in the application.
- Protection next to the data, in every page, Server Action, and Route Handler that uses workspace data.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` marked as replaced.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] List every use of `resolveFixedWorkspace`, and every entry point that reaches it.
- [ ] Replace the resolver and keep the workout and schedule rules unchanged.
- [ ] Return `401` from Route Handlers and a typed result from Server Actions without a session.
- [ ] Fail closed when the C# session verifier is unavailable or workspace membership is missing. Treat browser-supplied workspace IDs as untrusted.
- [ ] Keep what the person typed when the session ends before a write.
- [ ] Remove `PERSONAL_WORKSPACE_ID` from the application runtime.
- [ ] Update the decision documents.

## Validation

- Integration tests with two accounts try to read and change each other's records through every entry point.
- Tests call every Server Action and Route Handler without a session.
- Tests block protected data on revoked sessions, unavailable verification, and a second account using another workspace's identifiers.
- `rg "resolveFixedWorkspace|PERSONAL_WORKSPACE_ID" src` finds no application use.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] Without a session, no entry point returns or changes workspace data.
- [ ] An account cannot read or change the records of another account.
- [ ] The owner finds every previous workout and schedule record after signing in.
- [ ] A session that ends before a write does not erase what the person typed.

## Rollback

Restore a tested build that enforces account access. If no such build is available, close protected routes and writes while restoring the C# API and workspace resolver.

## Result

Not started.
