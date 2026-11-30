---
id: KZ-E00-T26
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remove the manual input templates

## Objective

The Kaizen repository has no root `templates/` folder.

## Context

- `templates/` holds three empty forms: weekly check-in, schedule change, and new coach workout.
- No code, script, or CI job reads them, and no commit changed them since their migration (`acf2095`, 2026-09-01), checked on 2026-11-29.

## Decisions

- 2026-11-30, maintainer: remove the folder; Git history keeps the forms.
- 2026-11-30, maintainer: priority `P2`.

## Inputs

- `templates/` — the three forms to remove.
- `docs/guides/UPDATING-TRAINING-DATA.md` — the steps that link to each form.
- `README.md` — the repository organization table.
- `CHANGELOG.md` — the release entry.

## Deliverables

- `templates/` removed.
- `docs/guides/UPDATING-TRAINING-DATA.md` asking for private records without a template.
- `README.md` without the `templates/` row.
- `CHANGELOG.md` with the removal.

## Subtasks

- [ ] Remove the three files with `git rm`.
- [ ] Update the guide, the README table, and the changelog.

## Validation

- `pnpm docs:check` passes.
- `git ls-files templates` prints nothing.
- `git grep -nE "templates/(CHECK-IN|MUDANCA|NOVO-TREINO)"` finds matches only in `docs/migration/MIGRATION-MANIFEST.md` and `docs/documentation-review.md`.
- The CI of the pull request passes.

## Acceptance criteria

- [ ] The repository tracks no file under the root `templates/` folder.
- [ ] `docs/guides/UPDATING-TRAINING-DATA.md` and `README.md` do not mention the removed folder.

## Out of scope

- `docs/templates/`, whose destination belongs to KZ-E00-T14.
- The provenance rows in `docs/migration/MIGRATION-MANIFEST.md` and the dated review in `docs/documentation-review.md`, which stay as history.

## Result

Not started.
