---
id: KZ-E14-T10
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03, KZ-E14-T06, KZ-E14-T08]
---

# Create and check tasks offline

## Objective

Create a task and change a task checkbox without a connection.

## Decisions

- 2026-11-30, owner: new task and task checkbox are the only schedule writes that work offline in the first release.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — rows `mutateScheduleAction`, `create_todo` and `complete`.
- `src/features/schedule/application/schedule-command.ts` — commands.
- `src/features/schedule/data/schedule-todo-writer.ts` — task writes.
- `src/features/schedule/ui/components/schedule-workspace/hooks/use-schedule-mutations.ts` — client mutations.
- `src/features/schedule/ui/components/todo-draft/todo-draft.tsx` — new task.
- `src/features/schedule/ui/components/todo-task-row/todo-task-row.tsx` — checkbox.

## Expected behavior

- Offline, a new task appears in its list with "waiting to sync". Its checkbox is available only after it syncs, because its ID comes from the server.
- When the list of a new task was deleted meanwhile, the task goes to Inbox.
- Offline, a checkbox keeps only the last tap. On a conflict, the last tap wins.
- When a checked task was deleted elsewhere, the write is dropped and the user is told.

## Deliverables

- `create_todo` and `complete` sent through the queue.
- The Inbox fallback in `create_todo`.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Send `create_todo` and `complete` through the queue, with one pending checkbox write per task.
- [ ] Add the Inbox fallback for a deleted list.
- [ ] On a revision conflict of a queued checkbox, read the current revision and send once more with a new `operationId`.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Integration tests cover a deleted list, a replay, a revision conflict, and a deleted task.
- In airplane mode, on an Android phone and an iPhone, a new task and a checkbox sync after the connection returns.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] A task created offline appears once on the server after it syncs.
- [ ] A task whose list was deleted appears in Inbox.
- [ ] Several taps on one checkbox offline send one write, with the last value.
- [ ] A checkbox of a deleted task is dropped, and the user sees a notice.

## Out of scope

- Editing, moving, and scheduling tasks, which stay `online-only`.

## Result

Not started.
