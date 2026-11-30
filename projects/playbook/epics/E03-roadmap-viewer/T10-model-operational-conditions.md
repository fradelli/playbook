---
id: PB-E03-T10
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T09]
---

# Model operational conditions

## Objective

Validated operational conditions explain why each task can start or finish.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 4. Canonical data and operational conditions.
- `scripts/build-roadmap-view.mjs` — current integration boundary.
- `scripts/roadmap-check.mjs` — current integration boundary.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [ ] Define the versioned operations.json schema and document a minimal example.
- [ ] Parse and validate optional project conditions and exact legacy external mappings.
- [ ] Derive start and completion eligibility without duplicating canonical status or ACTIVE data.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [ ] Unknown start conditions exclude a READY task from recommendations.
- [ ] Completion-only conditions do not prevent starting.
- [ ] Unmapped legacy external entries appear once as unknown start conditions.
- [ ] Invalid IDs, enum values, duplicate mappings, dates, or resolved conditions without evidence fail validation.
- [ ] Projects without operations.json remain readable.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Not started.
