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
- 2026-12-01, owner: the Suna API also moves to C#, later and with no task yet. `next-plus-api.md` holds the rules that do not depend on the API language, and marks every NestJS rule as transitional.
- 2026-12-24, owner: a Next.js app with a separate API keeps the `domain`, `application`, `data`, and `ui` layers of Kaizen, and uses Orval, TanStack Query, and React Hook Form instead of Prisma and Server Actions. The priority becomes `P1`, because SU-E16-T04 waits for this task.

## Inputs

- `standards/INVENTORY.md` — rows classified as profile, and "Conflicts".
- `fradelli/nestjs-suna-api: docs/ai/architecture/backend-architecture-overview.md`, `module-pattern.md`, `controller-pattern.md`, `use-case-pattern.md`, `repository-pattern.md`, `external-integrations-pattern.md`, and `code-style-pattern.md` in the same folder — NestJS rules.
- `fradelli/nestjs-suna-api: docs/ai/api/semantic-api-contracts.md`, `error-handling-foundation.md`, and `zod-swagger-foundation.md` in the same folder — API contract rules.
- `fradelli/nextjs-kaizen-app: docs/architecture/TARGET-ARCHITECTURE.md` — the four layers.
- `docs/decisions/api-contract-governance.md` and `docs/decisions/suna-csharp-api.md` — contract, error, and session rules.

## Deliverables

- `standards/profiles/next-fullstack.md` — Next.js with Server Actions and no separate backend (Kaizen).
- `standards/profiles/next-plus-api.md` — Next.js frontend with a separate API and a generated client (Suna), with the NestJS rules in their own transitional section.
- `standards/README.md` with the same description of `next-plus-api.md`.
- Profile column of the projects table in `README.md` linked to the profile files.

## Subtasks

- [ ] Write each profile from the inventory rows.
- [ ] Separate the NestJS rules from the rules that do not depend on the API language.
- [ ] State which general rules each profile overrides, if any.
- [ ] In `next-plus-api.md`, define where the generated client and the query hooks live, which data the server fetches, how queries are invalidated, and how an error `code` becomes a message.
- [ ] Link each project to its profile.

## Validation

- Each profile row in the inventory points to a profile section.
- `git diff --check` passes.

## Acceptance criteria

- [ ] Kaizen and Suna each declare one profile.
- [ ] Every NestJS rule in `next-plus-api.md` is in a section marked as transitional.
- [ ] `next-plus-api.md` names the only layer that may import the generated client.

## Out of scope

- Rules for a C# API.

## Result

Not started.
