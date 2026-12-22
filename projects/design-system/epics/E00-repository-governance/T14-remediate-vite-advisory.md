---
id: DS-E00-T14
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Remediate the vite and parse5 audit advisories

## Objective

Make `npm run audit` pass on `main` again by moving `vite` 8.3.5 and `parse5` 8.0.1 to patched versions, without mixing the fix into an unrelated pull request.

## Context

- GHSA-p4f5-76q4-ffq7, published on 2026-12-16, is a critical advisory for `vite`; its 8.3 range is from 8.3.0 up to but not including 8.3.7.
- GHSA-wp8c-jm64-5g84 is a high advisory for `parse5` from 7.0.0 up to but not including 8.1.1. `jsdom` 30.0.1, the unit test environment, resolves `parse5` 8.0.1 transitively; its `^8.0.1` range allows 8.1.1.
- `main` (`d98a538`) pins `vite` 8.3.5 as a direct development dependency. Storybook, Vitest, `@tailwindcss/vite`, and `@vitejs/plugin-react` share that one copy.
- On `main`, `npm audit --audit-level=high` reports 12 moderate and 1 critical vulnerability and exits with code 1; the `parse5` advisory then adds 1 high. `npm run ci` fails for every pull request, so both fixes ship together: a pull request with only one of them would still fail.
- KZ-E12-T24 remediated the same advisory in Kaizen.

## Decisions

- 2026-12-21, maintainer: plan and implement now, as `READY` with `P1`, and merge both pull requests once their CI passes.

## Inputs

- `package.json` — the exact `vite` pin and the `audit` script.
- `package-lock.json` — resolved versions of `vite`, `parse5`, and what they require.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — remediation workflow and evidence.

## Deliverables

- `package.json` and `package-lock.json` with `vite` 8.3.7, with no override.
- `package-lock.json` with `parse5` 8.1.1 under `jsdom`, with no `package.json` change and no override.
- A remediation pull request against `main`, on the branch `claude/DS-E00-T14-remediate-vite-advisory`, with the delivery record the standard asks for.

## Subtasks

- [x] Reproduce the audit failure from `main` and record the dependency paths of `vite` and `parse5`.
- [x] Move the `vite` pin to 8.3.7 and refresh the lockfile.
- [x] Refresh only `parse5` in the lockfile.
- [x] Run the audit and the repository validation.

## Validation

- `npm ci` succeeds from the committed lockfile.
- `npm audit --audit-level=high` exits with code 0.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] `package-lock.json` on `main` resolves only `vite` 8.3.7 and only `parse5` 8.1.1 or later.
- [x] The CI run of the merge commit on `main` passes, including the audit.
- [x] The diff changes only `package.json` and `package-lock.json`.

## Out of scope

- The 12 moderate advisories and the `moderate` audit gate: DS-E00-T09.
- A package release: `vite` and `parse5` are development dependencies and `@fradelli/ui` does not ship them.

## Result

Done on 2026-12-21: [design system PR #40](https://github.com/fradelli/design-system/pull/40), merged into `main` as `37f11d4`; planning in playbook PR #129 (`f2cca8d`).

- `vite` 8.3.5 to 8.3.7 (direct pin), with `rolldown` 1.2.19 and `postcss` 8.5.35, which it requires; `parse5` 8.0.1 to 8.1.1 under `jsdom` by lockfile refresh, with `entities` 9.0.0. No override.
- On `main` before the change, `npm audit --audit-level=high` reported 1 critical (GHSA-p4f5-76q4-ffq7) and 1 high (GHSA-wp8c-jm64-5g84); after it, 12 moderate and exit code 0.
- Locally: `npm ci`, audit, `tokens:check`, `icons:check`, `typecheck`, `format:check`, `lint`, `test:unit` (42 files, 129 tests), `storybook:build`, and `build` passed.
- GitHub CI passed `npm run ci` on the pull request and on the merge commit, including Publish Storybook.
- No Changeset: development dependencies only. The 12 moderate advisories stay with DS-E00-T09.
