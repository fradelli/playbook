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

- [x] Render a focused task graph with prerequisite-to-dependent arrows and labelled states.
- [x] Add explicit project and epic scope, neighborhood expansion, and a list alternative.
- [x] Integrate selection with the task panel and preserve viewport on data refresh.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [x] The graph uses task nodes and correctly directed dependency edges.
- [x] Selecting a node opens the same task panel and shareable selection.
- [x] Keyboard users can inspect equivalent dependency information through a list.
- [x] Data refresh preserves the graph viewport and handles removal of the selected task.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Delivered in [PR #96](https://github.com/fradelli/playbook/pull/96), squash-merged into main at `825282e` on 2026-12-04. The merged implementation matches the verified delivery head `1949a93`.

- The Dependencies view draws focused task nodes and prerequisite-to-dependent arrows, with explicit project/epic scope, neighborhood expansion, labelled status and eligibility, and an equivalent relationship list.
- Node and list selection open the shared task panel with a shareable URL. Browser checks confirmed keyboard activation, Escape dismissal and focus restoration, plus no document overflow at 320 and 390 px.
- A valid refresh removing selected task PB-E03-T14 retained zoom at 150%, SVG width 1386 and horizontal scroll at 205 px. The panel explained the missing task; dismissal restored focus to the task selector. Temporary fixtures were restored.
- All 181 tests, roadmap and skill checks, viewer typecheck/build and whitespace checks passed. Four graph fixtures cover direction, branching, scope, expansion, cycles, missing references and removal; reversing edges made the expected tests fail.
- PR CI and the merged-main CI [run](https://github.com/fradelli/playbook/actions/runs/47433749245) passed. Independent review has no blocking finding. README documents the graph controls and routes; no dependency or data contract changed.
