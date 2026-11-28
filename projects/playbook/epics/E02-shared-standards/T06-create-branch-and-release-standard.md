---
id: PB-E02-T06
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T04]
---

# Create the branch and release standard

## Objective

`standards/general/branches-and-releases.md` defines the long-lived branches, environments, promotion, hotfix flow, and changelog of every deployed Fradelli app.

## Context

- Kaizen uses `developer`, `staging`, and `master`, and its `CHANGELOG.md` records each task when it finishes, not when it reaches production.
- `standards/general/pull-requests.md` names `developer` to `staging` to `main` as an example promotion.
- The playbook keeps only `main`, and the design system releases with Changesets; neither is a deployed app.
- Unknown: the text for an empty changelog section. The language rule points to English, such as `- No changes in this category.`; the maintainer confirms it during this task.

## Decisions

- 2026-11-28, maintainer: apps start with two long-lived branches, `develop` (preview environment) and `main` (production).
- 2026-11-28, maintainer: `develop` stays releasable. Unfinished work stays on its task branch or enters behind a feature flag.
- 2026-11-28, maintainer: promotion between long-lived branches is a merge; cherry-pick is an exception recorded in the pull request.
- 2026-11-28, maintainer: a `release` branch between `develop` and `main`, deployed to a production-like environment, is an optional stage the standard documents for later adoption.
- 2026-11-28, maintainer: `CHANGELOG.md` follows Keep a Changelog with `Added`, `Changed`, `Fixed`, and `Removed` in every release; the release to `main` dates the `[Unreleased]` section.

## Inputs

- `standards/general/pull-requests.md` — section "Merge": the promotion example to replace.
- `standards/general/playbook-integration.md` — section "Where a new rule goes".
- `standards/README.md` — section "Available now".
- `fradelli/nextjs-kaizen-app: docs/decisions/CI-CD-GOVERNANCE.md` — current branch and deployment rules, to compare.
- `fradelli/nextjs-kaizen-app: CHANGELOG.md` — current entry format, to compare.

## Deliverables

- `standards/general/branches-and-releases.md` with the scope (deployed apps), branches, environments, promotion, hotfix, optional `release` stage, and changelog rules.
- `standards/general/pull-requests.md` with the promotion example on `develop` and `main`.
- `standards/README.md` listing the new standard.

## Subtasks

- [ ] Write the branch table: task branches from `develop`, `develop` to preview, `main` to production.
- [ ] Write the promotion steps: pull request `develop` to `main`, then merge `main` back into `develop`.
- [ ] Write the hotfix flow: `hotfix/<ID>-<description>` from `main`, pull request to `main`, then merge back into `develop`.
- [ ] Write the optional `release` stage with the conditions for adopting it and its flow.
- [ ] Write the changelog rules: entry in the task pull request, four sections, dated heading on release, empty `[Unreleased]` after it.
- [ ] Record the maintainer's choice for the empty-section text.
- [ ] Update `pull-requests.md` and `standards/README.md`.

## Validation

- `npm run roadmap:check` passes.
- `rg -n "developer|staging" standards/` returns no rule that names the old branches.

## Acceptance criteria

- [ ] `standards/general/branches-and-releases.md` names `develop`, `main`, and the optional `release`, each with its environment.
- [ ] The standard states that promotion is a merge and that a cherry-pick is recorded in the pull request.
- [ ] The standard describes the hotfix flow and the merge back into `develop`.
- [ ] The standard shows a changelog example with `[Unreleased]`, the four sections, and one dated release.
- [ ] `standards/general/pull-requests.md` no longer uses `developer` or `staging` as its promotion example.

## Out of scope

- Changing branches, CI, or deployment in a product repository (KZ-E00-T23 for Kaizen).
- Releases of the design system, which keep Changesets.

## Result

Not started.
