---
id: SU-E00-T07
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01]
---

# Translate the frontend documents to English

## Objective

The frontend repository has no Portuguese prose outside product copy.

## Context

- Checked at `b62bc74` on 2026-12-22. The one Portuguese document of `fradelli/nestjs-suna-api` is not translated, because SU-E04-T09 retires that repository.

## Inputs

- `fradelli/playbook: docs/agents/rules.md` — section "Language".
- `README.md` and `docs/frontend/README.md`.
- `docs/frontend/sandicts-mvp-screens-spec.md`, `sandicts-mvp-visual-system.md`, and `suna-brand-transition.md` in the same folder.
- `docs/frontend/sandicts-fradelli-design-system-adoption-plan.md` and `sandicts-fradelli-design-system-adoption-report.md` in the same folder.
- `docs/frontend/prototypes/` — `README.md` files; most are English and quote Portuguese product copy.

## Deliverables

- Each document in English, at the same path.
- A list in the pull request of the files that keep Portuguese because it is product copy.

## Subtasks

- [x] Search every Markdown file for Portuguese prose.
- [x] Remove a document that is only finished history instead of translating it, with the owner's approval.
- [x] Translate the others and keep quoted product copy.

## Validation

- A search for common Portuguese words, with and without accents, finds only quoted product copy.
- Every relative link of the changed files resolves.

## Acceptance criteria

- [x] No Markdown file has a Portuguese sentence outside quoted product copy.
- [x] No link points to a removed file.

## Result

Done on 2026-12-22.

- https://github.com/fradelli/nextjs-suna-app/pull/93 (`540775c`): the remaining documents are in English. The owner approved the removal of the design system adoption plan and report.
- The rollback rule, the reason for the explicit ESLint plugins, and the two E2E environments moved to the technical decisions. The open checks moved to SU-E02-T02.
- Evidence: on `developer`, Portuguese remains only in the files that the pull request lists as product copy, every relative link of the changed files resolves, and the six required CI checks passed.
- Follow-up for SU-E14 and SU-E06: the screens specification leaves the open match place undecided, omits the intent, visibility, and level policy of SU-BR-029, and has no state for an email that was not invited (SU-BR-006).
