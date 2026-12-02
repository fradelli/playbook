---
id: PB-E03-T09
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T07]
---

# Unify task eligibility and recommendation rules

## Objective

Task eligibility, ranking, and dependency impact use one deterministic domain implementation.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 3. Eligibility and recommendation rules.
- `scripts/build-roadmap-view.mjs` — current integration boundary.
- `scripts/roadmap-check.mjs` — current integration boundary.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [x] Extract pure domain functions without filesystem, DOM, or React imports.
- [x] Align dependency satisfaction with DONE only and distinguish open dependents from dependency releases.
- [x] Use the same applicable rules in the generator and checker without adding an install requirement.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [x] A CANCELLED prerequisite never satisfies a dependency.
- [x] Eligible tasks sort by priority, direct open dependents, and numeric task ID.
- [x] Multi-prerequisite fixtures distinguish open dependents from immediate dependency releases.
- [x] The checker and domain tests run without viewer packages.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

[PR #65](https://github.com/fradelli/playbook/pull/65) merged as `7c5e4ca`. The viewer and checker share dependency satisfaction. Recommendation ranking and dependency impact are covered by regression tests. All 90 tests and the roadmap check passed. No manual browser check was recorded.
