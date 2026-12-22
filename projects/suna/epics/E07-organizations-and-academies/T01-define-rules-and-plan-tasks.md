---
id: SU-E07-T01
epic: SU-E07
project: suna
repository: fradelli/playbook
depends_on: []
---

# Define the Organization and Academy rules and tasks

## Objective

The organization and Academy rules have no pending decision, and SU-E07 has the tasks that build them.

## Inputs

- `projects/suna/business-rules/organizations.md` — SU-BR-001, SU-BR-052, and SU-BR-054.
- `projects/suna/business-rules/academies.md` — the approved rules that also apply.
- `projects/suna/business-rules/accounts-and-access.md` — the approved rules that also apply.
- `projects/suna/business-rules/discrepancies.md` — the pending decisions on this area.
- `docs/product/sandicts-mvp-scope.md` — what the MVP includes.
- `docs/agents/workflows/define-rules.md` and `plan-task.md` in the same folder — how to decide rules and split tasks.
- `docs/decisions/suna-csharp-api.md` — the stack the tasks assume.

## Deliverables

- The approved rules in `projects/suna/business-rules/`, and no pending row for this area in `discrepancies.md`.
- The tasks of SU-E07: screen prototype, C# API, and web app with its end-to-end test, one repository per task.

## Subtasks

- [ ] Decide with the owner: ownership, membership, context selection, and the minimum and public fields of each profile.
- [ ] Publish the approved rules.
- [ ] Create the tasks, with the offline behavior of each screen.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each approved rule of this area is cited by at least one task.

## Acceptance criteria

- [ ] No row for this area in `discrepancies.md` is `Pending`.
- [ ] SU-E07 has at least one task for the API and one for the web app.
- [ ] Every new task has a priority the owner set.

## Out of scope

- Application code.

## Result

Not started.
