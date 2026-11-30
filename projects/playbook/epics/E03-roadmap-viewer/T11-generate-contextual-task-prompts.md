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

- [ ] Implement a pure action selector and formatter over validated task snapshots.
- [ ] Include canonical task paths, target repositories, relevant conditions, and real checkpoints.
- [ ] Cover all six action contexts and missing metadata without mutating source files.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [ ] READY, active, blocked, planned, completed, and cancelled tasks produce the documented action intent.
- [ ] Prompts require current-source verification and evidence-based roadmap updates.
- [ ] Cross-repository tasks distinguish the playbook document from the implementation repository.
- [ ] Missing branches, owners, and runtime sessions are not invented.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Not started.
