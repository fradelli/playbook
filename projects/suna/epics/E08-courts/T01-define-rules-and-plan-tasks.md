---
id: SU-E08-T01
epic: SU-E08
project: suna
repository: fradelli/playbook
depends_on: [SU-E07-T01]
---

# Define the court rules and tasks

## Objective

The court rules have no pending decision, and SU-E08 has the tasks that build them.

## Inputs

- `projects/suna/business-rules/courts-and-availability.md` — SU-BR-019 and SU-BR-020.
- `projects/suna/business-rules/discrepancies.md` — the pending decisions on this area.
- `docs/product/sandicts-mvp-scope.md` — what the MVP includes.
- `docs/agents/workflows/define-rules.md` and `plan-task.md` in the same folder — how to decide rules and split tasks.
- `docs/decisions/suna-csharp-api.md` — the stack the tasks assume.

## Deliverables

- The approved rules in `projects/suna/business-rules/`, and no pending row for this area in `discrepancies.md`.
- The tasks of SU-E08: screen prototype, C# API, and web app with its end-to-end test, one repository per task.

## Subtasks

- [ ] Decide with the owner: the minimum court fields, where prices live, and the court rules a player sees.
- [ ] Publish the approved rules.
- [ ] Create the tasks, with the offline behavior of each screen.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each approved rule of this area is cited by at least one task.

## Acceptance criteria

- [ ] No row for this area in `discrepancies.md` is `Pending`.
- [ ] SU-E08 has at least one task for the API and one for the web app.
- [ ] Every new task has a priority the owner set.

## Out of scope

- Application code.

## Result

Not started.
