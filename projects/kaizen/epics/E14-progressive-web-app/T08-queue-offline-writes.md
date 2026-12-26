---
id: KZ-E14-T08
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03, KZ-E14-T06, KZ-E17-T05]
---

# Queue offline writes and sync them

## Objective

Keep writes made without a connection on the device and send them when the app is open with a connection.

## Context

- The queue calls the Next.js use cases using the workspace resolved on the server by KZ-E17-T05.
- [KZ-E17-T06](../E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) defines ownership of waiting writes and how to revalidate the C# session before replay. The owner still decides whether this task waits for that map before implementation starts. Replay uses the approved account and session rules.
- [KZ-E16](../E16-backend-migration/README.md) moves the areas to the C# API. KZ-E16-T01 plans how queued writes reach it.

## Decisions

- 2026-11-30, owner: one versioned Route Handler receives the queue, as an exception to the rule of no internal REST, for the queue only.
- 2026-11-30, owner: the sync notices of the map are approved, including one that says the data is sent when the connection returns.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — sections "Sync notices", "Where the data stays", and "Shared redesign".
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Server Actions" and "Route Handlers".
- `src/features/schedule/ui/components/schedule-workspace/hooks/use-schedule-mutations.ts` — queue in memory today.
- `src/features/schedule/data/execute-schedule-command.ts` — schedule commands.
- `prisma/models/agenda.prisma` — `AgendaMutationReceipt`.
- `src/lib/security/request-origin.ts` and `src/lib/security/workspace.ts` — origin and workspace checks.
- `src/components/shared/app-shell/app-shell.tsx` — where the notices are mounted.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- When the connection drops, a notice says that records stay on this device and are sent when the internet returns.
- A queued write shows "waiting to sync" and is never shown as saved. Every page shows how many writes wait.
- When the connection returns with the app open, the notice shows "syncing" and then "all data synced".
- A rejected write stays on the device with the reason, and the user tries again or discards it.
- When the device cannot store a write, an error appears and what was typed stays on screen.
- "Clear device data" asks for confirmation when writes wait, and says how many would be lost.

## Deliverables

- One ordered queue in IndexedDB, with at most one pending write per record.
- A versioned Route Handler that receives a queued write and calls the same use cases as the Server Actions.
- The sync notices, in Portuguese and English.
- `docs/architecture/TARGET-ARCHITECTURE.md` with the exception in "Route Handlers".
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Create the queue in the device store, with a stable `operationId` per write.
- [ ] Create the Route Handler with the same origin, workspace, input, and revision checks as the Server Actions.
- [ ] Revalidate the online session before replay. Use the server-resolved workspace and apply the account-change behavior specified by KZ-E17-T06 before enabling device queue replay.
- [ ] Send one write at a time when the app opens, when it returns to the screen, and on the `online` event.
- [ ] Prevent two open tabs from sending the same queue at once.
- [ ] Build the notices and the choice between trying again and discarding.
- [ ] Record the exception in `docs/architecture/TARGET-ARCHITECTURE.md` and the change in `CHANGELOG.md`.

## Validation

- Unit tests cover order, replay, rejection, a network failure during sending, two tabs, and a device that cannot store.
- Integration tests show that the Route Handler rejects another origin, an unknown write kind, and an ownership field from the client.
- Integration tests prove that changing accounts follows the approved KZ-E17-T06 behavior and sends no write to a workspace owned by another account.
- A write queued with one build is accepted after a deploy of the next build.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] A queued write survives closing the app and is sent once after the connection returns.
- [ ] Sending the same write twice leaves one result on the server.
- [ ] A rejected write stays on the device until the user tries again or discards it.
- [ ] The Route Handler accepts only the write kinds marked `write offline` in the map.
- [ ] Each moment in the "Sync notices" table of the map shows its notice in Portuguese and English.

## Out of scope

- The writes that use the queue: KZ-E14-T09, KZ-E14-T10, and the planned areas. Tests use a write kind that exists only in tests.
- Sending with the app closed: Safari has no Background Sync.

## Rollback

Turn off the client queue and keep the Route Handler until every device has sent its pending writes.

## Result

Not started.
