---
id: PB-E05-T29
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Reuse the current flow before proposing an interface

## Objective

A proposal, wireframe, or change starts from the screen where the person already is, and adds a screen or a step only when that screen cannot do the job.

## Context

- `reuse-components` ran only when code changed, so a wireframe could propose an extra screen or dialog without checking the current one.
- A new screen can be unnecessary even when all of its components are shared.

## Decisions

- 2026-12-31, owner: open a pull request with the improvements that were in the main checkout of the playbook, joined with PB-E05-T28.

## Inputs

- `standards/frontend/component-reuse.md` and `docs/agents/workflows/reuse-components.md`.
- `docs/agents/workflows/fradelli.md` and `docs/agents/delivery-pipeline.md`.

## Deliverables

- The rule "Reuse the current flow" in the standard, with an example, an evidence row, and two review findings.
- The check of the current flow before step 1 of `reuse-components`, and the full test of the action after the code.
- The route of the Fradelli agent before the first proposal or wireframe.

## Subtasks

- [x] Add the rule and its evidence to the standard.
- [x] Change the skill, its catalog row, and the route of the agent.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.

## Acceptance criteria

- [x] The skill applies to a wireframe or a proposal without code.
- [x] A new screen, route, dialog, or step needs a recorded gap in the current screen.
- [x] The proofs of PB-E05-T28 stay in the skill.

## Out of scope

- A check in the CI of each product.

## Result

The rule, the skill, and the route are written.

**Not checked.** The skill on a real proposal or wireframe.
