---
id: KZ-E00-T23
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E02-T07]
external: [Maintainer points the preview and production deployments to the new branches]
---

# Adopt the develop and main release flow

## Objective

Kaizen uses `develop` for the preview environment and `main` for production, with a changelog dated on each release, as the playbook branch and release standard defines.

## Context

- The long-lived branches are `developer` (default), `staging`, and `master`, checked on 2026-11-28.
- `CHANGELOG.md` has one dated heading per finished task, mixes Portuguese and English, and has no `[Unreleased]` section.
- KZ-E00-T21 adds CI on pushes to the long-lived branches and depends on this task, so it uses the new names.

## Decisions

- 2026-11-28, maintainer: `developer` becomes `develop`, `master` becomes `main`, and `staging` is removed. A `release` branch comes later, when the standard's conditions apply.
- 2026-11-28, maintainer: the existing changelog entries stay below the new structure as history, unchanged.

## Inputs

- `fradelli/playbook: standards/general/branches-and-releases.md` — the rules to apply.
- `docs/decisions/CI-CD-GOVERNANCE.md` — branch, promotion, and deployment rules to rewrite.
- `.github/PULL_REQUEST_TEMPLATE/release-promotion.md` — the promotion template.
- `.github/workflows/ci.yml` — branch filters.
- `scripts/validate-governance.mjs` — base branch checks.
- `CHANGELOG.md` — current format.
- `CLAUDE.md` — sections that name branches or the changelog.

## Deliverables

- Branches `develop` (default) and `main` on GitHub, with protection rules; `developer`, `staging`, and `master` removed.
- `docs/decisions/CI-CD-GOVERNANCE.md`, the promotion template, CI, and the governance script using `develop` and `main`.
- `CHANGELOG.md` with `[Unreleased]` and the four sections above the historical entries.

## Subtasks

- [ ] Rename `developer` to `develop` and `master` to `main`, and set `develop` as the default branch.
- [ ] Merge anything only on `staging` into `develop`, then delete `staging`.
- [ ] Recreate the protection rules on `develop` and `main`.
- [ ] Update CI, the governance script, the promotion template, `CLAUDE.md`, and the CI/CD decision.
- [ ] Add `[Unreleased]` with the four sections to `CHANGELOG.md`.
- [ ] Ask the maintainer to point preview to `develop` and production to `main`.
- [ ] Retarget open pull requests to `develop`.

## Validation

- `gh api repos/fradelli/nextjs-kaizen-app/branches --jq '.[].name'` lists `develop` and `main` and none of the old names.
- `rg -n "developer|staging|master" .github scripts docs/decisions CLAUDE.md` returns no branch reference.
- A merge into `develop` deploys the preview, and a pull request from `develop` to `main` deploys production after merge.

## Acceptance criteria

- [ ] The default branch is `develop`, and `main` holds production.
- [ ] `developer`, `staging`, and `master` no longer exist on GitHub.
- [ ] CI and the governance check pass on a pull request to `develop`.
- [ ] `CHANGELOG.md` starts with `[Unreleased]` and the four sections.

## Rollback

- Recreate the old branches from `develop` and `main`, restore the previous default branch, and revert the pull request.

## Result

Not started.
