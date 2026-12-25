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
- `package.json` with `packageManager` set to the pnpm version of Kaizen, and `.npmrc` with `engine-strict`, `save-exact`, and `strict-peer-dependencies`.
- Workflows, scripts, documents, and the repository map that call pnpm.

## Subtasks

- [ ] Import the lockfile with `pnpm import` and compare the resolved versions.
- [ ] Rebuild the overrides from `pnpm audit`, without copying the list of Kaizen.
- [ ] Declare each package that the code imports without listing it.
- [ ] Change the workflows, the scripts, and the documents.

## Validation

- A clean clone installs with `pnpm install --frozen-lockfile`.
- Every CI job passes, and the preview deployment builds.
- `npm run skill:check -- <this checkout>` passes in the playbook clone.

## Acceptance criteria

- [ ] The repository has `pnpm-lock.yaml` and no `package-lock.json`.
- [ ] No workflow or script runs `npm ci`, `npm install`, or `npm run`.
- [ ] The direct dependencies keep the versions of SU-E16-T01.

## Rollback

- Revert the pull request, which restores `package-lock.json`.

## Result

Not started.
