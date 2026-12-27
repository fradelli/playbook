---
id: KZ-E06-T41
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add the start, pause, and finish of a workout to the server

## Objective

Record on the server when a workout starts, pauses, resumes, and finishes, so that another device and the program editor know that it is running.

## Decisions

- 2026-12-27, owner: the server records the start, pause, resume, and finish. Typed sets stay on the device until the workout is completed. Losing the device during a workout loses the sets, and the owner accepted that cost.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/05-execution.md` — EXE-02 to EXE-04, EXE-06, EXE-08, and EXE-12.
- `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.ts` — the clock and the local draft.
- `src/features/training/data/prisma-training-repository.ts` — the completion and its checks.
- `prisma/models/training.prisma` — statuses and execution intervals.
- `docs/plans/training/PLANOS-DE-TREINO.md` — section "Dependência crítica do executor".

## Expected behavior

- A workout started on one device shows as running or paused on another.
- A user has one running workout at a time. Starting another offers to pause the first.
- Without a connection, the workout keeps running on the device, and the app says that the server does not know yet.
- Discarding a started workout also ends it on the server.

## Deliverables

- Server Actions to start, pause, resume, and discard a workout, safe to repeat.
- The rule of one running workout per workspace, checked in the database.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Define with the owner what a second device can do with a workout started on the first, because the sets are not there.
- [ ] Define how drafts started before this change are recognized.
- [ ] Add the use cases, the database rule, and the client calls.
- [ ] Add tests for repeated requests, lost responses, and two devices.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Starting a workout in one browser shows it as running in another browser.
- [ ] Two simultaneous starts leave one running workout.
- [ ] Repeating a start, pause, resume, or finish request changes nothing.
- [ ] A workout completed after a connection loss keeps its sets and its intervals.

## Out of scope

- Saving each set on the server.
- An offline queue: KZ-E14-T08.

## Result

Not started.
