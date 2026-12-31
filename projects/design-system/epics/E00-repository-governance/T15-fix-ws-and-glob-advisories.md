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

- [x] Reproduce the failure on the lockfile of `main`.
- [x] Refresh `ws` and move the override.
- [x] Check that Storybook still builds and still documents the component properties, which is where the plugin uses `glob`.

## Validation

- `npm ci` succeeds and `npm run audit` exits with code 0.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] `npm run audit` reports no vulnerability at the `moderate` level on `main`.
- [x] The CI run of the merge commit passes.
- [x] The diff changes only `package.json` and `package-lock.json`.

## Out of scope

- A package release. Both are development dependencies, and `@fradelli/ui` does not ship them.
- The upgrade of the Storybook plugin that would remove the override.

## Result

Done on 2026-12-30: [design system PR #67](https://github.com/fradelli/design-system/pull/67), merged into `main` as `699b781`; planning in playbook PR #220 (`3815b51`).

- `ws` 8.23.1 to 8.23.4 by a lockfile refresh. The existing `glob` override moved from 14.0.6 to 15.0.20, with `minimatch` 11.0.31, `path-scurry` 4.1.8, and `@isaacs/nonrecursive-glob-match` 1.1.14, which it requires.
- The audit went from 3 moderate and 1 high vulnerability to 0.
- Storybook builds and has the same number of component property records (202) as before.
- GitHub CI passed `npm run ci` on the pull request and on the merge commit.
- Rejected: `npm audit fix --force`, which would downgrade `@storybook/react-vite` to 10.1.7.
- No Changeset: development dependencies only. The override can go when the Storybook plugin no longer uses `glob`; its 0.9.1 release does not.
