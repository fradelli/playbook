---
id: DS-E00-T15
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Fix the ws and glob audit advisories

## Objective

`npm run audit` passes on `main` again, with `ws` and `glob` on patched versions.

## Context

- The advisories were published on 2026-12-30: GHSA-rx28-c24h-x234 and GHSA-w7p6-25gg-jppr, high, for `ws` before 8.23.2; GHSA-c2rc-mfgr-7g6v, GHSA-hp5p-9wvv-f553, and GHSA-ph72-6qx5-m2gq, moderate, for `glob`. The last one covers `glob` up to 15.0.4, so no 14.x release is enough.
- `main` (`4c0e21a`) resolves `ws` 8.23.1, under `storybook` and `@vitest/browser`, and `glob` 14.0.6, which an override pins under `@joshwooding/vite-plugin-react-docgen-typescript`. The audit reports 3 moderate and 1 high vulnerability there.
- The audit blocks every pull request, starting with [design system PR #66](https://github.com/fradelli/design-system/pull/66) of DS-E02-T25, which changes no dependency.

## Decisions

- 2026-12-30, owner: create this task, fix it in its own pull request, and merge once CI passes. It merges before PR #66.

## Inputs

- `package.json` — the `glob` override.
- `package-lock.json` — the resolved `ws` and `glob`.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — the workflow and the evidence.

## Deliverables

- `package-lock.json` with `ws` 8.23.4, by a lockfile refresh.
- `package.json` and `package-lock.json` with the existing override on `glob` 15.0.20.

## Subtasks

- [ ] Reproduce the failure on the lockfile of `main`.
- [ ] Refresh `ws` and move the override.
- [ ] Check that Storybook still builds and still documents the component properties, which is where the plugin uses `glob`.

## Validation

- `npm ci` succeeds and `npm run audit` exits with code 0.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [ ] `npm run audit` reports no vulnerability at the `moderate` level on `main`.
- [ ] The CI run of the merge commit passes.
- [ ] The diff changes only `package.json` and `package-lock.json`.

## Out of scope

- A package release. Both are development dependencies, and `@fradelli/ui` does not ship them.
- The upgrade of the Storybook plugin that would remove the override.

## Result

Not started.
