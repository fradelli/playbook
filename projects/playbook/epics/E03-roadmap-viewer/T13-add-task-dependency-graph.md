---
id: PB-E03-T13
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T12]
---

# Add the task dependency graph

## Objective

The maintainer can inspect task prerequisites and dependents without losing the operational context.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.
- 2026-12-03, maintainer: Claude delivers PB-E03-T12, PB-E03-T13, and PB-E03-T14 instead of Codex.
- 2026-12-04, maintainer: Fradelli on Codex executes this task in the current session.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 5. Task panel and graph.
- `viewer/src/App.tsx`, `viewer/src/components/TaskPanel.tsx`, and `viewer/src/lib/route.ts` — React navigation and task selection boundaries.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [ ] Render a focused task graph with prerequisite-to-dependent arrows and labelled states.
- [ ] Add explicit project and epic scope, neighborhood expansion, and a list alternative.
- [ ] Integrate selection with the task panel and preserve viewport on data refresh.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [ ] The graph uses task nodes and correctly directed dependency edges.
- [ ] Selecting a node opens the same task panel and shareable selection.
- [ ] Keyboard users can inspect equivalent dependency information through a list.
- [ ] Data refresh preserves the graph viewport and handles removal of the selected task.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Not started.
