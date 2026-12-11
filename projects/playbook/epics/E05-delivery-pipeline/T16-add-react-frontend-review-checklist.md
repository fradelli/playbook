---
id: PB-E05-T16
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add a React frontend review checklist

## Objective

Reviewers apply the same checks for React code quality and user-facing behavior when a pull request touches the frontend.

## Inputs

- `docs/agents/workflows/review-pull-request.md` — Steps, frontend review and finding scope.
- `standards/general/pull-request-review.md` — Review order, evidence and human review.
- `standards/README.md` — Standards catalog.

## Deliverables

- `standards/frontend/react-review.md` — Review checklist and evidence expectations.
- A checklist entry in `standards/README.md` and conditional routing in `docs/agents/workflows/review-pull-request.md`.

## Subtasks

- [x] Document the applicable frontend review checks.
- [x] Route React-related diffs to the checklist from the review workflow.
- [x] Verify the routing and each checklist area against representative examples.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`.
- Walk through a React diff with a redundant derived state and an inaccessible action, and a backend-only diff. Check which checklist and evidence rules apply.

## Acceptance criteria

- [x] The workflow directs reviewers to the checklist when changes affect React UI or its supporting behavior.
- [x] The checklist covers readability, responsibilities, reuse and composition, HTML and accessibility, state and effects, and unused code.
- [x] The checklist asks for evidence for findings and preserves project-specific conventions and recorded decisions.

## Result

- [PR #115](https://github.com/fradelli/playbook/pull/115) merged as `80ff6b4`. Its tree matches the verified PR head `0e776cf`.
- The [review workflow](../../../../docs/agents/workflows/review-pull-request.md) routes React changes to the [shared checklist](../../../../standards/frontend/react-review.md). The six review areas require evidence for findings and defer to project conventions and recorded decisions.
- Manual walkthroughs covered a redundant derived state, an action inaccessible to keyboard users, and routing for a backend-only change. Validation used representative examples.
- Local roadmap, skill, and whitespace checks passed along with all 191 tests. [Roadmap check and Viewer build passed on GitHub.](https://github.com/fradelli/playbook/actions/runs/48711405313)
