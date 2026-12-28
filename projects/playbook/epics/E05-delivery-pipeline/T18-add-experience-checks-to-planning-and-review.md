---
id: PB-E05-T18
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T17]
---

# Add experience checks to the planning and review skills

## Objective

Screen texts and states are settled before the code, and a pull request with interface code is reviewed for experience.

## Decisions

- 2026-12-28, owner: improve the existing skills instead of adding other planning and review skills.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `docs/agents/workflows/refine-task.md`, `docs/agents/workflows/plan-change.md`, and `docs/agents/workflows/review-pull-request.md` — Steps.
- `docs/agents/references/definition-of-ready.md` — items.
- `standards/general/pull-request-review.md` — lenses and finding fields.
- `scripts/delivery-state.mjs` — how the findings report is read.

## Deliverables

- The `experience` lens in `standards/general/pull-request-review.md` and `docs/agents/workflows/review-pull-request.md`.
- A screen state item in `docs/agents/references/definition-of-ready.md`.
- An independent reading step in `docs/agents/workflows/refine-task.md`.
- The screen texts in the change plan of `docs/agents/workflows/plan-change.md`.

## Subtasks

- [ ] Add the lens, which runs `review-interface` only when interface files change.
- [ ] Send behavior that no criterion defines to the owner as a question, not to the author as a finding.
- [ ] Ask a reader who did not write the task for contradictions, incomplete results, and missing states.
- [ ] Require the empty, loading, and error states of a new screen.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Review one pull request with interface code and one without it, and compare which lenses ran.

## Acceptance criteria

- [ ] A pull request without interface files does not run the `experience` lens.
- [ ] The definition of ready names the empty, loading, and error states.
- [ ] A change plan with interface code lists the screen texts before the files.

## Out of scope

- `write-tests`, which already requires a failing run and a source for each expected value.

## Result

Not started.
