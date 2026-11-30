---
id: PB-E03-T12
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T08, PB-E03-T11]
---

# Build the operational dashboard and task panel

## Objective

The maintainer can identify active work, next work, and required actions and copy a task prompt from the React interface.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 2. Questions the home must answer; 5. Task panel and graph; 6. Prompt handoff.
- `viewer/server.mjs` — current integration boundary.
- `viewer/index.html` — current integration boundary.

## Deliverables

- Production implementation of the contract behavior named in Objective.
- Behavior tests and task Result evidence for the acceptance criteria.
- Documentation of changed commands or data contracts at their canonical location.

## Subtasks

- [ ] Build the four home sections from the derived read model with explicit overlapping counts.
- [ ] Add filters, direct task links, and an accessible task panel while retaining document access.
- [ ] Connect the formatter to clipboard feedback and a selectable-text fallback.
- [ ] Verify keyboard use, narrow layouts, and preserved selection after data updates.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the relevant viewer checks defined by the React migration when viewer source changes.
- Exercise the acceptance scenarios below with deterministic fixtures; record browser evidence for user interactions.

## Acceptance criteria

- [ ] Home membership and counts follow the contract for active tasks awaiting attention.
- [ ] The task panel shows reasons, actions, source links, and available checkpoints.
- [ ] Selecting or copying a task changes no repository files.
- [ ] Denied clipboard access exposes selectable prompt text.
- [ ] Filters and selection survive data updates; keyboard focus works and the page has no horizontal scroll at 320 or 390 px.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Not started.
