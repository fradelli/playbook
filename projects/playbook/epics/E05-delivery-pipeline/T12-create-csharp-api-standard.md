---
id: PB-E05-T12
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [KZ-E15-T02, PB-E02-T03]
---

# Create the C# API standard

## Objective

Every Fradelli C# API follows one set of rules for layers, errors, logs, configuration, and tests.

## Context

- 2026-12-10, owner: Suna is the first product to migrate to C#, and the Kaizen C# API (KZ-E15) moves to `P3`. This task moves to `P3` with it. Its dependency on KZ-E15-T02 changes when the Suna C# tasks exist.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — approved architecture.
- `standards/general/` and `standards/backend/` — rules that do not depend on the language.
- The API repository that KZ-E15-T02 creates — layers, checks, and CI.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `standards/backend/csharp-api.md`.
- A link in `standards/README.md`.

## Subtasks

- [ ] Separate what every C# API shares from what is only Kaizen.
- [ ] Write the rules: layer direction, thin endpoint, one handler per use case, typed results, validated configuration, structured logs without personal data, tests by level, and dependency audit.
- [ ] State which rules a script checks and which the review checks.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each rule is followed by the Kaizen API, or is listed as a proposal.

## Acceptance criteria

- [ ] Each rule names how it is checked.
- [ ] No Kaizen module, table, or route is in the standard.
- [ ] `standards/README.md` links to the standard.

## Out of scope

- Planning the Suna migration.

## Result

Not started.
