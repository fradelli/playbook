---
id: KZ-E12-T24
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remediate the vite 8.2.4 audit advisory

## Objective

Make `pnpm audit --audit-level=moderate` pass on `developer` again by moving `vite` 8.2.4 to a patched version, without mixing the fix into an unrelated pull request.

## Context

- GHSA-p4f5-76q4-ffq7, published on 2026-12-16, is a critical advisory for `vite` from 8.2.0 up to but not including 8.2.5. The advisory lists 8.2.6 as the first patched release; 8.2.5 was never published.
- `developer` (`16eb136`) resolves `vite` 8.2.4 only as a transitive development dependency: `vitest` 4.1.12 and `@vitest/mocker` 4.1.12, reached from `vitest`, `@vitest/coverage-v8`, and `@testing-library/jest-dom` (6 paths).
- `vitest` 4.1.12 is the latest 4.x release and asks for `vite` `^6.0.0 || ^7.0.0 || ^8.0.0`, which already allows 8.2.6, released on 2026-11-09. The minimum release age does not block it.
- The failure blocks the Dependency audit check of every open pull request, including #124. None of them changes `vite`.

## Inputs

- `pnpm-lock.yaml` — resolved `vite` versions.
- `package.json` and `pnpm-workspace.yaml` — only to confirm that no change is needed.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — remediation workflow and evidence.

## Deliverables

- `pnpm-lock.yaml` resolving `vite` 8.2.6 or later for every path, with no override and no change to `package.json`.
- A remediation pull request against `developer`, on the branch `claude/KZ-E12-T24-remediate-vite-advisory`, with the decision trail the standard asks for.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Reproduce the audit failure from `developer` and record `pnpm why vite`.
- [ ] Refresh only the `vite` entries of the lockfile and what `vite` 8.2.6 requires.
- [ ] Run the audit and `pnpm run ci`.
- [ ] After the merge, update the blocked branches from `developer` and rerun their CI.

## Validation

- `pnpm install --frozen-lockfile` and `pnpm audit --audit-level=moderate` pass.
- `pnpm why vite` shows only 8.2.6 or later.
- `pnpm run ci` passes.

## Acceptance criteria

- [ ] `developer` passes the Dependency audit check.
- [ ] The diff changes only `pnpm-lock.yaml` and `CHANGELOG.md`.
- [ ] Open pull requests pass the Dependency audit check after being updated from `developer`, without carrying the fix.

## Out of scope

- The low advisory GHSA-3924-r96c-gp9w for `minimatch` 11.0.9, below the audit threshold.
- Other dependency updates: KZ-E12-T21.

## Result

Not started.
