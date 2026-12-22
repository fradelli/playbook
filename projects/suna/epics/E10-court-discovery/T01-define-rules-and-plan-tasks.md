---
id: SU-E10-T01
epic: SU-E10
project: suna
repository: fradelli/playbook
depends_on: [SU-E09-T01]
---

# Define the court discovery rules and tasks

## Objective

The court discovery rules have no pending decision, and SU-E10 has the tasks that build them.

## Inputs

- `projects/suna/business-rules/courts-and-availability.md` — SU-BR-005 and SU-BR-023.
- `projects/suna/business-rules/accounts-and-access.md` — the approved rules that also apply.
- `projects/suna/business-rules/discrepancies.md` — the pending decisions on this area.
- `docs/product/sandicts-mvp-scope.md` — what the MVP includes.
- `docs/agents/workflows/define-rules.md` and `plan-task.md` in the same folder — how to decide rules and split tasks.
- `docs/decisions/suna-csharp-api.md` — the stack the tasks assume.

## Deliverables

- The approved rules in `projects/suna/business-rules/`, and no pending row for this area in `discrepancies.md`.
- The tasks of SU-E10: screen prototype, C# API, and web app with its end-to-end test, one repository per task.

## Subtasks

- [ ] Decide with the owner: what is visible without a session, how exact the times are, and pagination.
- [ ] Publish the approved rules.
- [ ] Create the tasks, with the offline behavior of each screen.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each approved rule of this area is cited by at least one task.

## Acceptance criteria

- [ ] No row for this area in `discrepancies.md` is `Pending`.
- [ ] SU-E10 has at least one task for the API and one for the web app.
- [ ] Every new task has a priority the owner set.

## Out of scope

- Application code.

## Result

Not started.
