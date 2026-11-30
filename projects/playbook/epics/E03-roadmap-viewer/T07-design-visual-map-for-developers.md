---
id: PB-E03-T07
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T03]
---

# Define the operational viewer contract

## Objective

The operational viewer has an approved behavior contract and an executable implementation roadmap.

## Decisions

- 2026-11-30, maintainer: implement directly after defining rules; static mockups and prototypes are not required.
- 2026-11-30, maintainer: use an operational home, task side panel, task graph, Portuguese contextual prompts, and a React interface with the design system.
- 2026-11-30, maintainer: unknown start conditions prevent recommendations; copying prompts does not mutate status, and harness actions record actual progress.
- 2026-11-30, maintainer: the viewer follows supported data, UI, and server changes in the served checkout automatically.

- 2026-11-30, maintainer: deliver shared agent rules and roadmap skill adapters together with this implementation plan.

## Inputs

- `docs/decisions/playbook-operational-dashboard-brief.md` — historical audit and alternatives.
- `docs/decisions/roadmap-visual-map.md` — current product decisions and implementation contract.
- `scripts/build-roadmap-view.mjs` — derived task data and recommendation rules.
- `viewer/app.js` and `viewer/map.js` — current navigation and epic graph.
- `viewer/server.mjs` and `viewer/start.mjs` — existing update lifecycle.
- `projects/playbook/epics/E03-roadmap-viewer/T08-use-design-system-components.md` — React migration and design system prerequisites.

## Deliverables

- `docs/decisions/roadmap-visual-map.md` with behavior, sources, architecture boundaries, and validation scenarios.
- Implementation tasks in the project index and epic order table.
- A research brief that points to the current contract instead of prescribing superseded prototypes.

- `docs/agents/rules.md`, the shared roadmap workflow, and thin Claude/Codex entry points.

## Subtasks

- [x] Extract shared rules and workflow; preserve existing rule links and validate both skill adapters.
- [x] Record approved home, task panel, graph, and prompt behavior.
- [x] Define eligibility, ranking, condition ownership, and source precedence.
- [x] Assign live update and recovery scenarios to implementation tasks.
- [x] Register tasks after the maintainer sets their priorities and check the complete dependency chain.

## Validation

- `npm run roadmap:check` passes with the registered tasks.
- `git diff --check` passes.
- Inspect the contract and task chain for an owner for every acceptance scenario.

## Acceptance criteria

- [x] The contract records approved behavior without requiring prototypes.
- [x] Eligibility, unknown conditions, ranking, and prompt side effects have deterministic rules.
- [x] Data refresh, UI refresh, restart, checkout changes, and invalid-data recovery have assigned verification tasks.
- [x] Implementation tasks exist in both roadmap tables with valid priorities and dependencies.
- [x] The research brief points to the current contract as the implementation authority.

## Out of scope

- Viewer application changes, direct agent control, and package publication.

## Result

[PR #64](https://github.com/fradelli/playbook/pull/64) merged as `dcb0fb9`. It records the approved contract, P1 implementation chain, and shared agent workflow. Roadmap validation passed with 238 tasks. Both skill entry points passed static metadata and reference checks; fresh-session invocation remains unverified.
