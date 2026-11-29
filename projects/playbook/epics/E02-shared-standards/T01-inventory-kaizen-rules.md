---
id: PB-E02-T01
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [PB-E00-T01]
---

# Inventory the Kaizen rules

## Objective

Classify each Kaizen rule document, and the shared engineering documents already in this repository, as general, stack profile, or project-only, before moving anything.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/architecture/TARGET-ARCHITECTURE.md` — architecture rules by section.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — style guide.
- `fradelli/nextjs-kaizen-app: docs/DOCUMENTATION-STANDARD.md` — documentation standard.
- `fradelli/nextjs-kaizen-app: docs/delivery/PULL-REQUEST-STANDARD.md` — pull request standard.
- `fradelli/nextjs-kaizen-app: AGENTS.md` — global rules section.
- `docs/engineering/code-semantics.md` and `docs/decisions/api-contract-governance.md` — shared rules already here.

## Deliverables

- `standards/INVENTORY.md`: one row per document section, with its class (general, frontend, backend, profile, project-only), its target path, and notes on conflicts between Kaizen and Suna.

## Subtasks

- [x] List the rule sections of each input.
- [x] Classify each section and propose a target path.
- [x] Record conflicts, such as Server Actions versus a separate API.
- [x] Confirm the planned `standards/` layout or propose a change.

## Validation

- Every section of every input has a row.
- `git diff --check` passes.

## Acceptance criteria

- [x] `standards/INVENTORY.md` gives every row a class and a target path, so the owner can approve each rule from it.

## Result

- `standards/INVENTORY.md` classifies 91 sections in 120 rows: 32 general, 14 frontend, 10 backend, 25 profile, and 39 project-only. A section that mixes classes has one row per part.
- A script compared the headings of every source with the rows at the recorded commits: none missing, none unknown.
- `AGENTS.md` has no rules since KZ-E00-T17, so `CLAUDE.md` of Kaizen was inventoried too.
- 16 conflicts are recorded with a proposal. The planned layout is kept with three proposed changes.
- Open points: the maintainer has approved no row yet; CS-05 waits for PB-E00-T03; no NestJS rule is in the inputs, so PB-E02-T02 lacks that source; Suna has no task for C-10 and C-11.
