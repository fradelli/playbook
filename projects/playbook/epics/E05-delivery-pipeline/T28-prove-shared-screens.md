---
id: PB-E05-T28
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Prove that shared screens and components are really shared

## Objective

No pull request with interface code opens while a screen or component only looks shared.

## Context

- On 2026-12-30 the owner found that starting a workout in Kaizen reloaded the whole screen. The rule was one screen for creating, viewing, and running. The delivery shared only the inner components, and nothing checked the rest. KZ-E06-T54 corrects it.
- On 2026-12-31 the owner found that three places build the card of a program and of a workout, with different features. KZ-E06-T65 corrects it.
- `reuse-components` ran only before the code. After it, the skill only compared images at two widths, and both defects pass that comparison.

## Decisions

- 2026-12-31, owner: create or adjust a skill that checks this always before a pull request.
- 2026-12-31, owner: the Fradelli agent calls `reuse-components` every time it reviews a task.

## Inputs

- `standards/frontend/component-reuse.md` and `docs/agents/workflows/reuse-components.md`.
- `docs/agents/workflows/`: `fradelli.md`, `refine-task.md`, `verify-change.md`, `review-pull-request.md`, and `open-pull-request.md`.
- `docs/agents/delivery-pipeline.md`: skill catalog and families.

## Deliverables

- The rules "One screen, many moments" and "One place builds each component" in the standard, with their evidence.
- The two proofs in `reuse-components`, and `docs/agents/references/screen-continuity.js`, which measures the first one.
- The calls from the Fradelli agent and from the stages that review, verify, and propose.

## Subtasks

- [x] Add the rules, the evidence, and the review findings to the standard.
- [x] Add the proofs to the skill, and the probe.
- [x] Make the agent and the stages call the skill.
- [x] Run the probe on the defect that started this task.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- The probe runs on Kaizen before KZ-E06-T54, with a throwaway database.

## Acceptance criteria

- [x] The probe reports the replaced screen when a workout starts from its program.
- [x] The probe reports no replacement on a screen that stays.
- [x] The workflow of the Fradelli agent calls `reuse-components` in every review of a task.
- [x] The verification and the proposal stop when the evidence is missing and interface code changed.

## Out of scope

- A check in the CI of each product that refuses a pull request without the evidence.
- The interface skills of PB-E05-T11, PB-E05-T17, and PB-E05-T18, which review texts, states, and access.

## Result

The probe ran on Kaizen `9c42073` with a throwaway database:

| Action | Kept | Address and scroll | Loading | Moments seen |
| --- | --- | --- | --- | --- |
| "Iniciar treino" on a program | nothing | another address, scroll from 120 to 0 | yes | reading, starting, empty page, reading again, running |
| "Editar" on a workout | the outer screen; the title and the first exercise card were replaced | same address, scroll from 125 to 129 | no | reading, editing |

The second row was not known before. On a small test page that only changes the text of its button, the probe kept every element, the address, and the scroll, with no loading and two moments.

**Not checked.** The probe on a real screen that stays: KZ-E06-T54 gives the first one. The full skill on a real delivery.
