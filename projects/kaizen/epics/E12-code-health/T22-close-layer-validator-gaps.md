---
id: KZ-E12-T22
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E00-T27, PB-E05-T03, PB-E05-T05, PB-E05-T06, PB-E05-T07, PB-E05-T08]
---

# Close the gaps in the layer boundary validator

## Objective

`pnpm structure:check` rejects every import that the architecture forbids between layers.

## Context

Checked on 2026-12-01 against `developer` (`eeb0bbf`), with one fixture per case:

- The validator accepts a package import in `domain`, `process.env` in `domain`, a dynamic import of `data` in `ui`, and an `application` file that imports `ui`.
- It reads imports with a regular expression and skips package names and `import()` calls.
- It does not look for import cycles. `src/` had none at runtime.

## Decisions

- 2026-12-01, owner: private material seen elsewhere is a source of ideas only. The code is written from scratch.
- 2026-12-01, owner: priority `P2`.
- 2026-12-01, owner: this task is the pilot of the [delivery pipeline](../../../playbook/epics/E05-delivery-pipeline/README.md).
- 2026-12-25, owner: `ui` may import `domain`, which holds only pure rules. The table "Dependências permitidas" changes and the code does not. On `6c57c5d`, `ui` had 41 runtime and 23 type-only imports of `domain` that the table did not list.

## Inputs

- `scripts/validate-layer-boundaries.mjs` — current rules.
- `scripts/validate-layer-boundaries.test.mjs` — current fixtures.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Stack escolhida", "Domínio", and "Dependências permitidas".
- `package.json` — scripts `structure:check` and `test:ci-scripts`, and the installed TypeScript version.

## Deliverables

- `scripts/validate-layer-boundaries.mjs` reading imports, exports, and `import()` calls with the TypeScript parser.
- Rules for packages and `process.env` in `domain`, for `application` importing `ui`, and for runtime import cycles.
- A list of known violations that fails when an entry no longer matches, if the new rules find any.
- The table "Dependências permitidas" with `ui` importing `domain`, and `application` and `data` using Zod at the input boundary, which "Stack escolhida" already allows.
- `scripts/validate-layer-boundaries.test.mjs` with one rejected and one accepted fixture for each new rule.

## Subtasks

- [ ] Replace the regular expression with the TypeScript parser.
- [ ] Add the package and `process.env` rules for `domain`.
- [ ] Reject every direction that the "Dependências permitidas" table does not list.
- [ ] Detect runtime import cycles, ignoring type-only imports.
- [ ] Add the fixtures.
- [ ] Run the validator on `src/` and fix or list each violation found.
- [ ] Before `finish-task` removes the worktree, record each pipeline stage, owner interruption, owner decision, review round, and skill feedback finding in the pull request body, and summarize them in `Result`, so PB-E05-T10 can read them after `.delivery/` is gone.

## Validation

- `pnpm structure:check` and `pnpm test:ci-scripts` pass.
- Each of the four cases in `Context` fails `pnpm structure:check` when added to `src/`.
- `data` importing `application` still passes.

## Acceptance criteria

- [ ] The validator rejects the four cases in `Context`.
- [ ] The validator rejects a runtime import cycle and accepts a type-only one.
- [ ] Each of `domain`, `application`, `data`, and `ui` has a rejected fixture for a direction missing from the "Dependências permitidas" table.
- [ ] A known violation that no longer exists in the code fails the validator.

## Out of scope

- Files that only tests import.
- Moving or renaming `scripts/`: KZ-E00-T19.
- The layers of any separate API.

## Result

Not started.
