---
id: PB-E05-T12
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T03, SU-E04-T02]
---

# Create the C# API standard

## Objective

Every Fradelli C# API follows one set of rules for layers, errors, logs, configuration, and tests.

## Context

- 2026-12-10, owner: Suna is the first product to migrate to C#, and the Kaizen C# API (KZ-E15) moves to `P3`. This task moves to `P3` with it. It depends on SU-E04-T02, the first Suna endpoint in C#.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/decisions/suna-csharp-api.md` — approved Suna architecture.
- `standards/general/` and `standards/backend/` — rules that do not depend on the language.
- `fradelli/dotnet-suna-api` — layers, checks, and CI, delivered by SU-E04-T01 and SU-E04-T02.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `standards/backend/csharp-api.md`.
- A link in `standards/README.md`.

## Subtasks

- [ ] Separate what every C# API shares from what is only Suna.
- [ ] Write the rules: layer direction, thin endpoint, one handler per use case, typed results, validated configuration, structured logs without personal data, tests by level, and dependency audit.
- [ ] State which rules a script checks and which the review checks.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Each rule is followed by the Suna API, or is listed as a proposal.

## Acceptance criteria

- [ ] Each rule names how it is checked.
- [ ] No Suna module, table, or route is in the standard.
- [ ] `standards/README.md` links to the standard.

## Out of scope

- Planning the Suna migration.

## Result

Not started.
