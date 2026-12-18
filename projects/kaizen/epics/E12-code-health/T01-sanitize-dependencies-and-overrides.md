---
id: KZ-E12-T01
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E00-T13]
---

# Sanitize dependencies and overrides

## Objective
Ensure every dependency uses an exact version and every pnpm override still matches a resolved package and a current reason.

## Context

Findings from the 2026-11-23 audit:

- `lucide-react` uses `^1.71.0`, which contradicts `save-exact=true` and the architecture rule of exact versions.
- `pnpm-workspace.yaml` has overrides with the selectors `@prisma/config@7.10.0` and `prisma@7.10.0`, but the lockfile resolves 7.10.1; `mysql2` resolves to 3.24.4, not to the 3.23.1 of the override.
- `minimumReleaseAgeExclude` mentions `@fradelli/ui@0.3.0 || 0.6.0`, while the package comes from `vendor/`.

## Inputs
- `package.json` — `dependencies` and `devDependencies`.
- `pnpm-workspace.yaml` — `overrides` and `minimumReleaseAgeExclude`.
- `pnpm-lock.yaml` — resolved versions.
- `docs/architecture/TARGET-ARCHITECTURE.md` — section "Stack escolhida" (Chosen stack).

## Deliverables
- `package.json` with exact versions only.
- `pnpm-workspace.yaml` with overrides that match the current lockfile, each with its corresponding security advisory, or removed when the parent package already fixes the issue.
- Updated `minimumReleaseAgeExclude`.

## Subtasks
- [x] Pin the `lucide-react` version.
- [x] Check each override against the lockfile and the security advisory.
- [x] Remove or update overrides that have no effect.
- [x] Update the minimum-age exclusions.

## Validation
- `pnpm install --frozen-lockfile` and `pnpm audit --audit-level=moderate` pass.
- `pnpm why <package>` confirms the version applied by each remaining override.

## Acceptance criteria
- [x] No direct dependency uses a version range.
- [x] Every override in `pnpm-workspace.yaml` matches a version resolved in `pnpm-lock.yaml` and has a recorded advisory.

## Result

Done on 2026-12-16: [Kaizen PR #121](https://github.com/fradelli/nextjs-kaizen-app/pull/121), squash-merged into `developer` as `16eb136`; all seven CI checks passed.

- `lucide-react` 1.90.0, `husky` 9.1.7, and `lint-staged` 17.7.0 are exact, at the versions already resolved.
- Removed the overrides that matched nothing (`@prisma/config@7.10.0>deepmerge-ts`, `prisma@7.10.0>mysql2`, `minimatch@10.2.6>brace-expansion`) and `minimumReleaseAgeExclude`. Every remaining override names its advisory, including `semver@>=6.0.0 <6.3.2` (GHSA-rfgr-cjwv-66j6), which arrived through Kaizen PR #122.
- Local on `587d320`: `pnpm install --frozen-lockfile`, `pnpm audit --audit-level=moderate` (one low finding), `pnpm why` for each override, and `pnpm run ci` (783 unit and 99 integration tests) passed.
- Left for KZ-E12-T21: `minimatch` 11.0.10 (low GHSA-3924-r96c-gp9w). Left for the owner: `vendor/braces/` and its override, whose advisory was withdrawn.
