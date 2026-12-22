---
id: SU-E14-T01
epic: SU-E14
project: suna
repository: fradelli/playbook
depends_on: [SU-E11-T01]
---

# Define the open match rules and tasks

## Objective

The open match rules have no pending decision, and SU-E14 has the tasks that build them.

## Inputs

- `projects/suna/business-rules/open-matches.md` — SU-BR-029 to SU-BR-046, SU-BR-078, and SU-BR-079.
- `projects/suna/business-rules/discrepancies.md` — the pending decisions on this area.
- `docs/product/sandicts-mvp-scope.md` — what the MVP includes.
- `docs/product/sandicts-open-match-implementation-roadmap.md` — increments and decision gate.
- `docs/agents/workflows/define-rules.md` and `plan-task.md` in the same folder — how to decide rules and split tasks.
- `docs/decisions/suna-csharp-api.md` — the stack the tasks assume.

## Deliverables

- The approved rules in `projects/suna/business-rules/`, and no pending row for this area in `discrepancies.md`.
- The tasks of SU-E14: screen prototype, C# API, and web app with its end-to-end test, one repository per task.

## Subtasks

- [ ] Decide with the owner: the waitlist, the cutoffs, completion and no-show, updates and reminders, link previews, match cost, suggestions, and metrics.
- [ ] Publish the approved rules.
- [ ] Create the tasks, with the offline behavior of each screen.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each approved rule of this area is cited by at least one task.

## Acceptance criteria

- [ ] No row for this area in `discrepancies.md` is `Pending`.
- [ ] SU-E14 has at least one task for the API and one for the web app.
- [ ] Every new task has a priority the owner set.

## Out of scope

- Application code.

## Result

Not started.
