---
id: PB-E05-T13
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T06, PB-E05-T10, PB-E05-T12, KZ-E15-T03]
---

# Create the C# API skills

## Objective

Each recurring change in a C# API has one skill that follows the C# standard.

## Context

- KZ-E15-T03 delivers the first real module, which the skills use as their example.
- 2026-12-10, owner: Suna is the first product to migrate to C#, and KZ-E15 moves to `P3`. This task moves to `P3` with it. Its dependency on KZ-E15-T03 changes when the Suna C# tasks exist.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

- 2026-12-10, owner: register the five C# skill workflows, including bootstrap-csharp-api, before application migration. Instruction availability does not complete this task or authorize an API implementation. Preserve its priority and dependencies for standard alignment and runtime validation.

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/backend/csharp-api.md` — future approved rules from PB-E05-T12; absent until that dependency delivers.
- `docs/agents/references/csharp-api-design-proposal.md` — portable proposal for the registered workflows, not the approved standard.
- The module that KZ-E15-T03 delivers — reference example.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/bootstrap-csharp-api.md`, with matching Codex and Claude skill entry points.

- `docs/agents/workflows/create-endpoint.md`, with entry points in `.claude/skills/create-endpoint/SKILL.md` and `.agents/skills/create-endpoint/SKILL.md`.
- `docs/agents/workflows/add-integration.md`, with entry points in `.claude/skills/add-integration/SKILL.md` and `.agents/skills/add-integration/SKILL.md`.
- `docs/agents/workflows/add-logging.md`, with entry points in `.claude/skills/add-logging/SKILL.md` and `.agents/skills/add-logging/SKILL.md`.
- `docs/agents/workflows/change-database.md`, with entry points in `.claude/skills/change-database/SKILL.md` and `.agents/skills/change-database/SKILL.md`.
- A C# section in `docs/agents/workflows/write-tests.md` and in `docs/agents/workflows/write-documentation.md`.

## Subtasks

- [ ] Align all five registered workflows with the approved standard and verify bootstrap on an authorized disposable target.

- [ ] `create-endpoint`: go from the domain to the infrastructure, the endpoint, the registration, and the contract, and call `write-tests` and `write-documentation`.
- [ ] `add-integration`: define timeout, failure, and retry behavior, and keep the external contract out of the domain.
- [ ] `add-logging`: choose the level by the kind of operation, use structured properties, and never log personal data or secrets.
- [ ] `change-database`: review the SQL, keep the schema and the migration in one commit, and state the rollback.
- [ ] Add the C# sections to the test and documentation skills.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run `create-endpoint` on one planned endpoint and record the gate results in `Result`.

## Acceptance criteria

- [ ] `create-endpoint` lists its steps in layer order, and each step has a done condition.
- [ ] `add-logging` forbids personal data and secrets.
- [ ] `change-database` requires a rollback.
- [ ] No skill names a Kaizen module as a rule.

## Out of scope

- NestJS skills: the Suna API moves to C#.
- Creating the Suna C# API.

## Result

Workflows and host entries are registered as instruction capabilities. Remaining delivery: align with PB-E05-T12, add C# guidance to the generic test/documentation skills when available, and verify bootstrap plus an endpoint against an authorized real target. Source/scenario review is not runtime validation. Existing dependencies remain until a concrete Suna delivery replaces the historical Kaizen dependency through a separate roadmap decision.
