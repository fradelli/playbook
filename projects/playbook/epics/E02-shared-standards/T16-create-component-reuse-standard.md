---
id: PB-E02-T16
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the component reuse standard and skill

## Objective

Agents that implement or refactor an interface use the components the application and the design system already have, so screens stay consistent.

## Decisions

- 2026-12-23, owner: always follow the component patterns already used on other screens, and keep the rule in a document that Fradelli reads whenever it implements or refactors.
- 2026-12-23, owner: plan and implement now. The case that led to it was the Kaizen diet page, which rebuilt the date navigation of the calendar with other buttons.
- 2026-12-24, owner: screens that follow the same pattern have the closest possible layout and use the same components. The rule becomes a skill inside Fradelli, which looks in the project for ready components before any new screen is implemented, and always follows the design system. The case was the list of nutrition plans, built with its own card, buttons, and no search although the training list had them.

## Inputs

- `docs/agents/workflows/plan-change.md` — Steps.
- `docs/agents/workflows/implement-change.md` — Steps, Output, Standards.
- `docs/agents/workflows/review-pull-request.md` — Steps, review lenses.
- `standards/frontend/react-review.md` — Composition and reuse.

## Deliverables

- `standards/frontend/component-reuse.md` — search order, sharing rules, evidence table, project pattern table, and review findings.
- `docs/agents/workflows/reuse-components.md` with its two entry points, its catalog row, and its route in the Fradelli workflow.
- Links to it in the plan, implementation, and review workflows, the React checklist, and `standards/README.md`.

## Subtasks

- [x] Write the standard.
- [x] Link it from the three workflows and the checklist.
- [x] Create the `reuse-components` skill and call it from Fradelli, the plan, and the implementation.
- [x] Use it in a real delivery.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- The delivery of the shared plan list of Kaizen (KZ-E12-T30) has the evidence table.

## Acceptance criteria

- [x] An agent that implements interface code reaches the standard from its workflow without being told about it.
- [x] Fradelli runs `reuse-components` before any interface code, and a plan without its table is incomplete.
- [x] The standard says where to look, in which order, and when a new component is allowed.
- [x] A reviewer has explicit grounds to report a rebuilt component.
- [x] One real delivery records the evidence table.

## Result

Done on 2026-12-25: [PR #160](https://github.com/fradelli/playbook/pull/160), squash-merged as `4c628dd`. The first delivery with the evidence table is [Kaizen PR #144](https://github.com/fradelli/nextjs-kaizen-app/pull/144). An independent agent review approved it.
