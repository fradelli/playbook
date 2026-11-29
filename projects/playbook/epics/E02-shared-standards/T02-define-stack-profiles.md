---
id: PB-E02-T02
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T01]
---

# Define the stack profiles

## Objective

Describe each stack in `standards/profiles/`, so a project can declare one profile and inherit its rules.

## Decisions

- 2026-11-29, maintainer: the architecture documents of `fradelli/nestjs-suna-api` are sources for `next-plus-api.md`. They are only read.
- 2026-11-29, maintainer: each profile keeps the layer folder names of its code. The direction of dependencies is a general rule.
- 2026-11-29, maintainer: `next-fullstack.md` allows an internal route that only reads, for navigation on the client. Writes stay in Server Actions.

## Inputs

- `standards/INVENTORY.md` — rows classified as profile, and "Conflicts".
- `fradelli/nestjs-suna-api: docs/ai/architecture/backend-architecture-overview.md`, `module-pattern.md`, `controller-pattern.md`, `use-case-pattern.md`, `repository-pattern.md`, `external-integrations-pattern.md`, and `code-style-pattern.md` in the same folder — NestJS rules.
- `fradelli/nestjs-suna-api: docs/ai/api/semantic-api-contracts.md`, `error-handling-foundation.md`, and `zod-swagger-foundation.md` in the same folder — API contract rules.

## Deliverables

- `standards/profiles/next-fullstack.md` — Next.js with Server Actions and no separate backend (Kaizen).
- `standards/profiles/next-plus-api.md` — Next.js frontend with a separate NestJS API and a generated client (Suna).
- Profile column of the projects table in `README.md` linked to the profile files.

## Subtasks

- [ ] Write each profile from the inventory rows.
- [ ] State which general rules each profile overrides, if any.
- [ ] Link each project to its profile.

## Validation

- Each profile row in the inventory points to a profile section.
- `git diff --check` passes.

## Acceptance criteria

- [ ] Kaizen and Suna each declare one profile.

## Result

Not started.
