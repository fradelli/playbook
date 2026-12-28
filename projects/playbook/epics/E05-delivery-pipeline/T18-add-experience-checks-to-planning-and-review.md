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

- [x] Add the lens, which runs `review-interface` only when interface files change.
- [x] Send behavior that no criterion defines to the owner as a question, not to the author as a finding.
- [x] Ask a reader who did not write the task for contradictions, incomplete results, and missing states.
- [x] Require the empty, loading, and error states of a new screen.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Review one pull request with interface code and one without it, and compare which lenses ran.

## Acceptance criteria

- [x] A pull request without interface files does not run the `experience` lens.
- [x] The definition of ready names the empty, loading, and error states.
- [x] A change plan with interface code lists the screen texts before the files.

## Out of scope

- `write-tests`, which already requires a failing run and a source for each expected value.

## Result

The lens, the readiness item, the independent reading, and the texts in the plan are in the skills. Three readers in clean contexts tried them. They changed nothing and posted nothing.

| Trial | Interface files | Experience lens | Result |
| --- | --- | --- | --- |
| `fradelli/nextjs-kaizen-app` pull request 137 | none | not run, and the report says why | 8 findings in the other lenses, and 2 questions for the owner |
| `fradelli/nextjs-kaizen-app` pull request 139 | 13 read | ran | 3 of its 8 findings: a focus lost after saving, an option change that is not announced, and a text that misleads. Also 3 questions for the owner |
| Independent reading of PB-E05-T19 | — | — | 12 gaps, such as a sketch with no format and no path when the owner rejects every concept |

**Corrections from the trial.** The standard now says how to set the severity of an experience finding, how to write a CI job that stands for a local command, where discarded candidates go, and that a question for the owner is valid for any behavior, not only for a screen. After the independent review, a question reaches the owner before the pull request opens, and behavior outside the task stays a finding.

**Not checked.** The page runs of the lens, because the applications were not installed. The screen texts in a real change plan. The findings on the two pull requests were not verified one by one, and the gaps of PB-E05-T19 stay open for that task.
