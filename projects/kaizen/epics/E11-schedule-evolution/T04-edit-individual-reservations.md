---
id: KZ-E11-T04
epic: KZ-E11
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E11-T03]
---

# Move and resize an individual reservation

## Objective

Create the missing contracts to edit only the selected reservation, without moving the parent or changing other reservations of the task.

## Inputs

- [docs/plans/agenda/RECONCILIATION.md](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/RECONCILIATION.md) — reconciled agenda contracts; read only the section matching the scope.
- [docs/plans/agenda/AGENDA-DRAG-AND-DROP.md](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/AGENDA-DRAG-AND-DROP.md) — drag-and-drop plan and scenarios; read only the section matching the scope.
- [docs/product/telas/agenda-regras-de-produto.md](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/product/telas/agenda-regras-de-produto.md) — schedule product rules.
- [src/features/schedule/application/schedule-command.ts](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/src/features/schedule/application/schedule-command.ts) — existing schedule commands.
- [src/features/schedule/data/schedule-writer.ts](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/src/features/schedule/data/schedule-writer.ts) — schedule writes.
- [src/features/schedule/ui/components/reservation-editor/reservation-editor.tsx](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/src/features/schedule/ui/components/reservation-editor/reservation-editor.tsx) — reservation editor.
- [docs/architecture/TARGET-ARCHITECTURE.md](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/architecture/TARGET-ARCHITECTURE.md) — apply the sections relevant to the change before editing code.
- [docs/plans/pwa/OFFLINE-MAP.md](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/pwa/OFFLINE-MAP.md) — section "Planned areas".

## Expected behavior

- Offline, moving and resizing a reservation are disabled with the reason, and an open editor keeps its values (`online-only`).

## Deliverables

- Commands that edit one reservation, with revision checks on the reservation and the affected parents.
- The reservation editor and the gesture using the same operation.

## Subtasks

- [x] Define commands and validate the revision of the reservation and of the affected parents.
- [x] Reuse occupancy, the time grid, history, and receipts.
- [x] Integrate the editor and the gesture using the same operation.

## Validation

- Links, IDs, and dependencies resolve, and the behavior agrees with the product rules.
- When implementation is authorized, the proportional gates and the plan scenarios run, and the Result records what ran and what remains pending. Tests not run do not count as evidence.

## Acceptance criteria

- [x] The reservation keeps its ID, todoId, and shared checkbox.
- [x] Editing one reservation does not move the parent or its siblings.
- [x] Internal occupancy, cancellation, retry, and concurrency are covered by tests.

## Out of scope

- Recurrence, execution inference, and implicit change of all reservations.

## Result

Done on 2026-12-16: [Kaizen PR #123](https://github.com/fradelli/nextjs-kaizen-app/pull/123), squash-merged into `developer` as `ee3177f`; all seven CI checks passed, including Dependency audit.

- `place_reservation` moves or resizes one reservation by ID, checking the revision of the reservation and of the receiving block, and touches the block it leaves and the block it enters. The task, its checkbox, its block, and its other reservations are not written.
- The gesture (drag and both edges) and the reservation editor send the same command; offline both wait, and the editor keeps its values.
- Local tests: 782 unit, 104 integration (5 new: identity, occupancy, nested block, stale revisions, retry, concurrency, rollback), and 14 Chromium browser tests, one new. Build, data, docs, and script checks passed.
- Not done: physical iOS and Android and screen reader checks. The owner still confirms the two placement decisions in `fradelli/nextjs-kaizen-app: docs/evidence/agenda/KZ-E11-T04-RESERVATION-PLACEMENT.md`: a task dropped outside any block, or stretched past its block's edge, leaves the block.
