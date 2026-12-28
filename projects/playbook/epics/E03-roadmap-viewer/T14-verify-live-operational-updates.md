---
id: PB-E03-T14
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T13]
---

# Complete live snapshot recovery and verification

## Objective

Open viewers converge on valid local changes and explain stale data, disconnections, and required recovery actions.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.
- 2026-12-03, maintainer: Claude delivers PB-E03-T12, PB-E03-T13, and PB-E03-T14 instead of Codex.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 7. Live update contract; 10. Acceptance and handoff.
- `viewer/server.mjs` — current integration boundary.
- `viewer/start.mjs` — current integration boundary.
- `viewer/watch-changes.mjs` — current integration boundary.
- `scripts/build-roadmap-view.mjs` — current integration boundary.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [ ] Index the relevant docs/ documents and watch the same supported source set, including operations.json.
- [ ] Publish versioned complete snapshots and prevent obsolete builds from replacing newer results.
- [ ] Expose stale, first-load error, disconnected, and action-required states with automatic recovery.
- [ ] Exercise local edits, restart, compatible Git updates, and dependency/bootstrap exceptions in an isolated worktree.
- [ ] Record actual second-device evidence separately from automated local coverage.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [ ] Invalid edits retain the last valid snapshot with a diagnostic; first-load failure never appears as an empty roadmap.
- [ ] Fixing data and reconnecting a server recover without manual refresh.
- [ ] Supported data, UI, restart, and checkout changes converge within the contract acceptance bound while retaining navigation.
- [ ] Manifest/bootstrap exceptions show the required action without automatic installs or Git mutation.
- [ ] Freshness and connection labels never claim observed agent runtime activity.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Cancelled on 2026-12-26 by the owner: the board of [PB-E06](../E06-playbook-board/README.md) replaces the viewer. PB-E06-T12 delivers its live updates.
