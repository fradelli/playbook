---
id: SU-E00-T08
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01]
---

# Remediate the postcss-selector-parser advisory

## Objective

The required dependency audit of the Suna frontend passes again.

## Context

- GHSA-67xj-gfww-g738 affects `postcss-selector-parser` 7.0.0 to 7.1.7, with moderate severity. Only `eslint-plugin-tailwindcss` uses the package, through `postcss-nested`.
- The audit blocked every frontend pull request on 2026-12-22.

## Decisions

- 2026-12-22, owner: create this task and deliver it now, in its own pull request.

## Inputs

- `package.json` — the `postcss-selector-parser` override.
- `docs/ai/ci-cd/security-audit-remediation.md` — isolation and fix selection.

## Deliverables

- `package.json` and `package-lock.json` with `postcss-selector-parser` 7.1.8.

## Subtasks

- [ ] Raise the override to the patched version and refresh the lockfile.

## Validation

- `npm audit --audit-level=moderate` passes.
- The CI of the pull request passes.

## Acceptance criteria

- [ ] The audit reports no vulnerability of moderate severity or higher.
- [ ] No other package version changes.

## Out of scope

- Upgrading `eslint-plugin-tailwindcss`.

## Result

Not started.
