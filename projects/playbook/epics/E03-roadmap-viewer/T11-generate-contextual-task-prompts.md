---
id: PB-E03-T11
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T10]
---

# Generate contextual task prompts

## Objective

Each task produces a Portuguese harness prompt that matches its verified action context.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 6. Prompt handoff.
- `scripts/build-roadmap-view.mjs` — current integration boundary.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [x] Implement a pure action selector and formatter over validated task snapshots.
- [x] Include canonical task paths, target repositories, relevant conditions, and real checkpoints.
- [x] Cover all six action contexts and missing metadata without mutating source files.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [x] READY, active, blocked, planned, completed, and cancelled tasks produce the documented action intent.
- [x] Prompts require current-source verification and evidence-based roadmap updates.
- [x] Cross-repository tasks distinguish the playbook document from the implementation repository.
- [x] Missing branches, owners, and runtime sessions are not invented.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Done on 2026-12-03 with [PR #67](https://github.com/fradelli/playbook/pull/67), merged on 2026-12-01 (`4718293`).

- `scripts/roadmap-task-prompt.mjs` selects the intent from canonical status, `canStart`, pending dependencies, and unresolved start conditions, and writes the Portuguese prompt. It reads a task snapshot and writes nothing.
- `scripts/build-roadmap-view.mjs` publishes `prompt.intent` and `prompt.text` on each task with the ACTIVE checkpoint and the snapshot `generatedAt`; `docs/decisions/roadmap-visual-map.md` section 6 documents the fields.
- `scripts/build-roadmap-view.test.mjs`: "selects prompt actions from eligibility and canonical status" covers the six intents on frozen snapshots, the verification and evidence sentences, and the absence of branch, owner, and `undefined` when they are missing; "publishes a cross-repository prompt" checks the playbook path, the implementation repository, the branch, and the snapshot time.
- On 2026-12-03 on `main`: `node --test scripts/build-roadmap-view.test.mjs` passed 22 tests; at merge, `npm test` passed 94, `npm run roadmap:check` 238 tasks, and `git diff --check` passed.
- No viewer source changed, so no browser check applied. Clipboard use belongs to PB-E03-T12.
