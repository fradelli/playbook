---
id: DS-E00-T14
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Remediate the vite 8.3.5 audit advisory

## Objective

Make `npm run audit` pass on `main` again by moving `vite` 8.3.5 to a patched version, without mixing the fix into an unrelated pull request.

## Context

- GHSA-p4f5-76q4-ffq7, published on 2026-12-16, is a critical advisory for `vite`; its 8.3 range is from 8.3.0 up to but not including 8.3.7.
- `main` (`d98a538`) pins `vite` 8.3.5 as a direct development dependency. Storybook, Vitest, `@tailwindcss/vite`, and `@vitejs/plugin-react` share that one copy.
- On `main`, `npm audit --audit-level=high` reports 12 moderate and 1 critical vulnerability and exits with code 1, so `npm run ci` fails for every pull request.
- KZ-E12-T24 remediated the same advisory in Kaizen.

## Decisions

- 2026-12-21, maintainer: plan and implement now, as `READY` with `P1`, and merge both pull requests once their CI passes.

## Inputs

- `package.json` — the exact `vite` pin and the `audit` script.
- `package-lock.json` — resolved versions of `vite` and what it requires.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — remediation workflow and evidence.

## Deliverables

- `package.json` and `package-lock.json` with `vite` 8.3.7, with no override.
- A remediation pull request against `main`, on the branch `claude/DS-E00-T14-remediate-vite-advisory`, with the delivery record the standard asks for.

## Subtasks

- [ ] Reproduce the audit failure from `main` and record the dependency paths of `vite`.
- [ ] Move the `vite` pin to 8.3.7 and refresh the lockfile.
- [ ] Run the audit and the repository validation.

## Validation

- `npm ci` succeeds from the committed lockfile.
- `npm audit --audit-level=high` exits with code 0.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [ ] `package-lock.json` on `main` resolves only `vite` 8.3.7.
- [ ] The CI run of the merge commit on `main` passes, including the audit.
- [ ] The diff changes only `package.json` and `package-lock.json`.

## Out of scope

- The 12 moderate advisories and the `moderate` audit gate: DS-E00-T09.
- A package release: `vite` is a development dependency and `@fradelli/ui` does not ship it.

## Result

Not started.
