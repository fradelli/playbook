---
id: SU-E16-T02
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E16-T01]
---

# Move the frontend to pnpm

## Objective

The Suna frontend installs, runs, tests, and deploys with pnpm, as Kaizen does.

## Decisions

- 2026-12-24, owner: use pnpm in Suna, the package manager of Kaizen.

## Inputs

- `package.json` and `package-lock.json` — `packageManager`, `engines`, overrides, and scripts that call `npm`.
- `.npmrc` — registry settings.
- `.github/workflows/` — CI and both deployments, on Vercel until SU-E03-T01 moves them to the VPS.
- `docs/agents/repository-map.json`, `README.md`, and `docs/ai/` — documented commands.
- `fradelli/nextjs-kaizen-app: package.json`, `pnpm-workspace.yaml`, `.npmrc`, and `.github/workflows/` — the pnpm version, install rules, and CI setup to reuse.

## Deliverables

- `pnpm-lock.yaml` and `pnpm-workspace.yaml`, with the overrides that Suna itself needs and the reason for each one.
- `package.json` with `packageManager` set to the pnpm version of Kaizen, and `pnpm-workspace.yaml` with `engineStrict`, `saveExact`, and `strictPeerDependencies`, because pnpm 11 ignores these rules in `.npmrc`.
- Workflows, scripts, documents, and the repository map that call pnpm.

## Subtasks

- [x] Import the lockfile with `pnpm import` and compare the resolved versions.
- [x] Rebuild the overrides from `pnpm audit`, without copying the list of Kaizen.
- [x] Declare each package that the code imports without listing it.
- [x] Change the workflows, the scripts, and the documents.

## Validation

- A clean clone installs with `pnpm install --frozen-lockfile`.
- Every CI job passes, and the preview deployment builds.
- `npm run skill:check -- <this checkout>` passes in the playbook clone.

## Acceptance criteria

- [x] The repository has `pnpm-lock.yaml` and no `package-lock.json`.
- [x] No workflow or script runs `npm ci`, `npm install`, or `npm run`.
- [x] The direct dependencies keep the versions of SU-E16-T01.

## Rollback

- Revert the pull request, which restores `package-lock.json`.

## Result

Done on 2026-12-25 with [Suna PR #102](https://github.com/fradelli/nextjs-suna-app/pull/102), merged into `develop` as `63fa7da`.

- The frontend uses pnpm 11.25.0. The audit reports no vulnerability, so Suna needs no override.
- `pnpm-workspace.yaml` also sets `minimumReleaseAge` to 24 hours. Without the explicit value, pnpm adds its own exceptions during a common install.
- The owner accepted `@tanstack/react-query` 5.108.9 instead of 5.108.10, which was less than 24 hours old. The other direct dependencies keep their versions, and `postcss` is now declared.
- The six CI checks, 275 unit tests, and 32 local end-to-end tests passed. An independent review found no code defect, and its two minor findings were corrected before the merge.
- The preview was deployed with pnpm, and its home, sign-in, and discovery pages open. Production did not change.
