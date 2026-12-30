---
id: DS-E00-T09
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Raise the dependency audit gate to moderate

## Objective

Make the dependency audit block CI at the `moderate` level, as the dependency security remediation standard requires.

## Context

- `package.json` runs `npm audit --audit-level=high`; on `145bb6e` it hides 15 moderate advisories.
- All 15 come from development dependencies; `npm audit --omit=dev --audit-level=moderate` finds none.
- The affected chains are `eslint` and `typescript-eslint` (`minimatch`), `style-dictionary` (`glob`, `minimatch`), `@storybook/react-vite` (`glob`), and `qs`.
- `npm audit` suggests a fix for `style-dictionary` and `@storybook/react-vite` only by downgrading to an older major.

## Inputs

- `package.json` — `audit` script and development dependencies.
- `package-lock.json` — resolved versions of the affected packages.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — whole file.

## Deliverables

- `package.json` with `npm audit --audit-level=moderate`.
- Updated development dependencies or reviewed `overrides` that clear every moderate advisory.
- A dedicated remediation pull request with the decision trail the standard requires.

## Subtasks

- [x] Update `eslint` and `typescript-eslint` to the versions without the `minimatch` advisory.
- [x] Resolve the `glob`, `minimatch`, and `qs` chains without downgrading `style-dictionary` or Storybook to an older major.
- [x] Change the `audit` script to `--audit-level=moderate`.

## Validation

- `npm audit --audit-level=moderate` exits with code 0.
- `npm run ci` passes.

## Acceptance criteria

- [x] The `audit` script in `package.json` uses `--audit-level=moderate`.
- [x] `npm audit --audit-level=moderate` reports 0 vulnerabilities on the merged `main`.
- [x] No `style-dictionary` or `@storybook/*` package moves to an older major version.

## Result

Done on 2026-12-29: [design system PR #62](https://github.com/fradelli/design-system/pull/62), merged into `main` as `0f51f8e`. `npm audit --audit-level=moderate` finds 0 vulnerabilities on `main`, and `npm run ci` passed.

- Before: 12 moderate advisories, all transitive and in development tools, from `minimatch`, `glob`, and `semver`. The `qs` advisory was no longer there.
- Updates in the same major: `eslint` 10.17.0, `typescript-eslint` 8.77.0, and `style-dictionary` 5.8.1. The lockfile takes `semver` 7.8.6 and 6.3.2.
- Override: `glob` 14.0.6, only under `@joshwooding/vite-plugin-react-docgen-typescript`, which `@storybook/react-vite` 10 needs. Remove it when Storybook takes a newer version of that package.
- Not chosen: Storybook 11, which is a new major, and `npm audit fix --force`.
- The new `style-dictionary` writes three duration tokens in seconds, with the same values. Published in `0.13.0`.
