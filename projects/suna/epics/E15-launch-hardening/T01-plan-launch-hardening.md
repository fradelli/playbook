---
id: SU-E15-T01
epic: SU-E15
project: suna
repository: fradelli/playbook
depends_on: [SU-E10-T01, SU-E13-T01, SU-E14-T01]
---

# Plan the launch hardening

## Objective

SU-E15 has the tasks that prove the MVP is ready for real people.

## Inputs

- `docs/product/sandicts-mvp-scope.md` — the critical path.
- `projects/suna/business-rules/README.md` — the rules that need a negative or concurrency test.
- `docs/decisions/suna-csharp-api.md` — the VPS that hosts the API, and the database hosting that still has no decision.

## Deliverables

- The tasks of SU-E15: access isolation audit, accessibility and responsive review, full end-to-end path, concurrency and refusal tests, synthetic data, operations guide, and production hosting.

## Subtasks

- [ ] Decide with the owner whether the production database stays on Neon or moves to the VPS.
- [ ] Create the tasks, one repository each.
- [ ] Ask the owner for the priority of each task.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.

## Acceptance criteria

- [ ] Each item of the deliverable has a task or a recorded reason to leave it out.
- [ ] The production database hosting decision has a date.

## Out of scope

- Application code.

## Result

Not started.
