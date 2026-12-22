---
id: SU-E13-T01
epic: SU-E13
project: suna
repository: fradelli/playbook
depends_on: [SU-E07-T01, SU-E12-T01]
---

# Define the Academy plan rules and tasks

## Objective

The Academy plan rules have no pending decision, and SU-E13 has the tasks that build them.

## Inputs

- `projects/suna/business-rules/academies.md` — SU-BR-055 to SU-BR-064.
- `projects/suna/business-rules/discrepancies.md` — the pending decisions on this area.
- `docs/product/sandicts-mvp-scope.md` — what the MVP includes.
- `docs/product/sandicts-academy-plan-model.md` — the detailed plan model.
- `docs/agents/workflows/define-rules.md` and `plan-task.md` in the same folder — how to decide rules and split tasks.
- `docs/decisions/suna-csharp-api.md` — the stack the tasks assume.

## Deliverables

- The approved rules in `projects/suna/business-rules/`, and no pending row for this area in `discrepancies.md`.
- The tasks of SU-E13: screen prototype, C# API, and web app with its end-to-end test, one repository per task.

## Subtasks

- [ ] Decide with the owner: whether the published rules already settle states, validity, timezone, and limits.
- [ ] Publish the approved rules.
- [ ] Create the tasks, with the offline behavior of each screen.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each approved rule of this area is cited by at least one task.

## Acceptance criteria

- [ ] No row for this area in `discrepancies.md` is `Pending`.
- [ ] SU-E13 has at least one task for the API and one for the web app.
- [ ] Every new task has a priority the owner set.

## Out of scope

- Application code.

## Result

Not started.
