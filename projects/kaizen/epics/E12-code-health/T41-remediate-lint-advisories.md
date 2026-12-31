---
id: KZ-E12-T41
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remediate the minimatch and js-yaml audit advisories

## Objective

Make `pnpm audit --audit-level=moderate` pass on `developer` again, without mixing the fix into the pull request of the program editor.

## Context

- On 2026-12-31, `developer` (`25e8533`) has 8 findings: 1 high, 4 moderate, and 3 low.
- `js-yaml` 4.3.2 is transitive, through `eslint` and `@eslint/eslintrc`. The first patched 4.x release is 4.3.3, inside the declared range.
- `minimatch` 11.0.9 comes from an existing override in `pnpm-workspace.yaml`. GHSA-p9q2-3w37-w9wr needs 11.0.25, the first release that fixes every reported advisory.
- `@isaacs/nonrecursive-glob-match` 1.1.0 is a dependency of `minimatch`. The first patched release is 1.1.11.
- The failure blocks the Dependency audit check of every open pull request, including Kaizen #161.

## Inputs

- `pnpm-workspace.yaml`: current overrides and their comments.
- `pnpm-lock.yaml`: resolved versions.
- `fradelli/playbook: standards/general/dependency-security-remediation.md`: workflow, override requirements, and evidence.

## Deliverables

- The `minimatch` override set to 11.0.25, with a comment that names the advisory.
- `pnpm-lock.yaml` with `js-yaml` 4.3.3 and `@isaacs/nonrecursive-glob-match` 1.1.14, and no change to `package.json`.
- A pull request against `developer` on the branch `claude/KZ-E12-T41-remediate-lint-advisories`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Reproduce the audit failure from `developer`.
- [x] Change the override and refresh only the lockfile entries it needs.
- [x] Run the audit, lint, and the other gates.
- [x] After the merge, update Kaizen #161 from `developer`.

## Validation

- `pnpm install --frozen-lockfile` and `pnpm audit --audit-level=moderate` pass.
- `pnpm lint` passes, because `eslint` uses both packages.
- Every CI check of the pull request passes.

## Acceptance criteria

- [x] `developer` passes the Dependency audit check.
- [x] The diff changes only `pnpm-workspace.yaml`, `pnpm-lock.yaml`, and `CHANGELOG.md`.
- [x] Kaizen #161 passes the Dependency audit check after the update, without carrying the fix.

## Out of scope

- Other dependency updates, including `js-yaml` 5 and `prisma` 8.

## Result

Done on 2026-12-31: [Kaizen PR #162](https://github.com/fradelli/nextjs-kaizen-app/pull/162), squash-merged into `developer` as `25924e7`; all seven CI checks passed. Planning in playbook PR #223.

- `pnpm audit --audit-level=moderate` reports no known vulnerabilities. Lint, types, format, structure, and the CI scripts passed locally.
- Kaizen #161 passes the Dependency audit check after the update from `developer`, without a dependency change of its own.
