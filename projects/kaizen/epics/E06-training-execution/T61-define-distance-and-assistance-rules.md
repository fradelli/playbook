---
id: KZ-E06-T61
epic: KZ-E06
project: kaizen
repository: fradelli/playbook
depends_on: [KZ-E06-T50]
---

# Define the rules for distance and assistance in a set

## Objective

Make the business rules of sets cover distance, distance with time, and assistance in kilograms.

## Context

- Split on 2026-12-31 from [KZ-E06-T50](T50-use-exercise-catalog-in-program-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- The app already accepts a distance and a distance with time. KZ-BR-023 lists only repetitions, seconds, and contacts.
- 2026-12-29, owner: carries and sleds take a load and a distance, running and cycling take a distance and a time, and climbing stairs takes only a time.
- 2026-12-29, owner: the volume of an assisted exercise uses the body weight minus the assistance, and has no value without the body weight.

## Inputs

- `projects/kaizen/business-rules/exercises-and-sets.md`: KZ-BR-023, KZ-BR-030, KZ-BR-033, and KZ-BR-035.
- `projects/kaizen/business-rules/discrepancies.md`: the rows of these rules.

## Deliverables

- The updated rules, with examples.
- The updated discrepancies.

## Subtasks

- [ ] Propose to the owner how a distance counts in the volume.
- [ ] Update the rules with the approved decisions.
- [ ] Record what the app still does differently.

## Validation

- `npm run roadmap:check` passes.

## Acceptance criteria

- [ ] The rules say which measures a set needs for each type of exercise.
- [ ] The rule of the volume says what happens with a distance and with an assistance, by decision of the owner.

## Out of scope

- Changing the app: [KZ-E06-T62](T62-show-only-the-fields-a-set-uses.md).

## Result

Not started.
