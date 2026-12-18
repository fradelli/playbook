---
id: KZ-E12-T23
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remediate the semver 6.3.1 audit advisory

## Objective

Make `pnpm audit --audit-level=moderate` pass on `developer` again by moving `semver` 6.3.1 to a patched version, without mixing the fix into an unrelated pull request.

## Context

- GHSA-rfgr-cjwv-66j6, published on 2026-12-15, is a moderate advisory for `semver` from 6.0.0 up to but not including 6.3.2.
- `developer` (`6e72ca3`) resolves `semver` 6.3.1 through `@babel/core` (from `next`, `styled-jsx`, and `next-intl`), `@babel/helper-compilation-targets`, `eslint-plugin-import`, `eslint-plugin-react`, and `node-exports-info`.
- Every parent asks for `^6.3.1`, which already allows 6.3.2, released on 2026-11-02. The minimum release age does not block it.
- The failure blocks the Dependency audit check of pull requests #121 (KZ-E12-T01) and #123 (KZ-E11-T04), and the KZ-E06-T29 branch. None of them changes `semver`.
- On 2026-12-16 the owner chose a dedicated task, following `standards/general/dependency-security-remediation.md`, instead of fixing it inside pull request #121.

## Inputs

- `pnpm-lock.yaml` — resolved `semver` versions.
- `package.json` and `pnpm-workspace.yaml` — only to confirm that no change is needed.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — remediation workflow and evidence.

## Deliverables

- `pnpm-lock.yaml` resolving `semver` 6.3.2 or later on the 6.x line for every affected path, with no override and no change to `package.json`.
- A remediation pull request against `developer`, on the branch `claude/KZ-E12-T23-remediate-semver-advisory`, with the decision trail the standard asks for.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Reproduce the audit failure from `developer` and record `pnpm why semver`.
- [ ] Refresh only the `semver` entries of the lockfile.
- [ ] Run the audit and `pnpm run ci`.
- [ ] After the merge, update the blocked branches from `developer` and rerun their CI.

## Validation

- `pnpm install --frozen-lockfile` and `pnpm audit --audit-level=moderate` pass.
- `pnpm why semver` shows no 6.x version below 6.3.2.
- `pnpm run ci` passes.

## Acceptance criteria

- [ ] `developer` passes the Dependency audit check.
- [ ] The diff changes only `pnpm-lock.yaml` and `CHANGELOG.md`.
- [ ] Pull requests #121 and #123 pass the Dependency audit check after being updated from `developer`, without carrying the fix.

## Out of scope

- Exact versions and overrides: KZ-E12-T01.
- Other dependency updates: KZ-E12-T21.

## Result

Cancelled on 2026-12-16: superseded. Kaizen PR #122 (KZ-E10-T09, `4cb1d8e`) added the override `semver@>=6.0.0 <6.3.2: 6.3.2` to `developer`, which passed the audit again, and KZ-E12-T01 recorded the advisory ID in that override. The remediation pull request of this task, [Kaizen PR #125](https://github.com/fradelli/nextjs-kaizen-app/pull/125), was closed without merging. Kaizen PR #122 mixed the fix into a feature pull request, against `standards/general/dependency-security-remediation.md`.
