---
id: KZ-E12-T27
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remediate the mysql2 3.24.4 audit advisory

## Objective

Make `pnpm audit --audit-level=moderate` pass on `developer` again by moving `mysql2` 3.24.4 to a patched version, without mixing the fix into an unrelated pull request.

## Context

- GHSA-f763-mv98-7rv9 (CVE-2026-139877), published on 2026-12-21, is a high advisory for `mysql2` up to 3.24.6: SQL injection when the MySQL server runs with `NO_BACKSLASH_ESCAPES`. The first patched release is 3.25.0. GHSA-fx9j-5664-pqx4 is its withdrawn duplicate.
- `developer` (`7433cbd`) resolves `mysql2` 3.24.4 only as a transitive dependency: `prisma` 7.10.1, reached directly and as a peer of `@prisma/client` 7.10.1 (2 paths).
- `prisma` 7.10.1 is the latest stable 7.x release and pins `mysql2` to exactly 3.24.4, so a lockfile refresh cannot reach a patched version. `prisma` 8 is a release candidate and a major upgrade.
- Kaizen uses PostgreSQL. The Prisma CLI loads `mysql2` only for MySQL connections, so the exposure in Kaizen is low; the audit gate still blocks.
- The failure blocks the Dependency audit check of every open pull request, including Kaizen #129. The Dependabot pull requests #127 and #128 do not change `mysql2`.

## Inputs

- `pnpm-workspace.yaml` — current overrides and their comments.
- `pnpm-lock.yaml` — resolved `mysql2` version.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — remediation workflow, override requirements, and evidence.

## Deliverables

- A narrow override `prisma@7.10.1>mysql2` in `pnpm-workspace.yaml`, set to 3.26.7, with a comment that names the advisory and the parent that needs it.
- `pnpm-lock.yaml` resolving only that `mysql2` version, with no change to `package.json`.
- A remediation pull request against `developer`, on the branch `claude/KZ-E12-T27-remediate-mysql2-advisory`, with the decision trail the standard asks for.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Reproduce the audit failure from `developer` and record `pnpm why mysql2`.
- [x] Add the override and refresh only the lockfile entries it changes.
- [x] Run the audit, the Prisma CLI, and `pnpm run ci`.
- [x] After the merge, update the blocked branches from `developer` and rerun their CI.

## Validation

- `pnpm install --frozen-lockfile` and `pnpm audit --audit-level=moderate` pass.
- `pnpm why mysql2` shows only 3.26.7.
- `prisma generate`, `prisma validate`, and `prisma migrate deploy` still work and create no drift.
- `pnpm run ci` passes.

## Acceptance criteria

- [x] `developer` passes the Dependency audit check.
- [x] The diff changes only `pnpm-workspace.yaml`, `pnpm-lock.yaml`, and `CHANGELOG.md`.
- [x] Open pull requests pass the Dependency audit check after being updated from `developer`, without carrying the fix.

## Out of scope

- The upgrade to `prisma` 8.
- The low advisory reported by the audit, below the threshold.
- Other dependency updates: KZ-E12-T21, which removes this override when a `prisma` release stops pinning a vulnerable `mysql2`.

## Result

Done on 2026-12-22: [Kaizen PR #130](https://github.com/fradelli/nextjs-kaizen-app/pull/130), squash-merged into `developer` as `dffdc50`; all seven CI checks passed. Planning in playbook PR #138.

- The override `prisma@7.10.1>mysql2` resolves `mysql2` 3.26.7 (and `sql-escaper` 1.10.5, which it requires) instead of 3.24.4; no `package.json` change. 3.26.7 instead of the first patched 3.25.0, because 3.26.2 to 3.26.5 add security fixes.
- `pnpm install --frozen-lockfile`, `pnpm why mysql2`, `pnpm audit --audit-level=moderate` (one low finding), `prisma migrate deploy`, and the gates of `pnpm run ci` (809 unit and 111 integration tests) passed.
- Updated from `developer`, Kaizen PRs #127 (`6bff916`), #128 (`0ec4f30`), and #129 (`0ac351c`) pass the Dependency audit check without carrying the fix.
