---
id: SU-E00-T09
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [PB-E02-T07]
---

# Adopt the develop and main release flow

## Objective

The Suna frontend uses `develop` for the preview environment and `main` for production, as the playbook branch and release standard defines.

## Context

- The long-lived branches are `developer`, `staging`, and `master`, checked on 2026-12-25. The default branch is `master`.
- `staging` and `master` hold only promotion merge commits that `developer` does not have. Neither one has a file change of its own.
- GitHub Actions deploys through the Vercel CLI: a push to `staging` deploys the preview, and a push to `master` deploys production. The Vercel Git integration is off.
- [SU-E03-T01](../E03-domain-and-hosting/T01-connect-suna-domain.md) moves these deployments to the VPS. If it finishes first, apply the branch names to its workflows and skip the Vercel subtask.
- The GitHub environment `preview` accepts only `staging`, and `Production` accepts only `master`. One ruleset protects each long-lived branch by its exact name.
- After this task, each merge into `develop` deploys the preview. Today, that needs a promotion to `staging`.
- The C# API already uses `develop` and `main`.

## Decisions

- 2026-12-25, owner: `developer` becomes `develop`, `master` becomes `main`, and `staging` is removed. A `release` branch comes later, when the conditions of the standard apply.

## Inputs

- `fradelli/playbook: standards/general/branches-and-releases.md` — the rules to apply, including hotfixes.
- `.github/workflows/ci-pr.yml` — branch filters, promotion rules, and the check of the reusable callers.
- `.github/workflows/cd-vercel-preview.yml` and `.github/workflows/cd-vercel-production.yml` — deployment triggers.
- `.github/PULL_REQUEST_TEMPLATE/` — the promotion and vulnerability templates.
- `CLAUDE.md`, `README.md`, and `docs/agents/repository-map.json` — base branch and delivery rules.
- `docs/ai/task-finalization-workflow.md` and `docs/ai/ci-cd/security-audit-remediation.md` — target branch of a pull request.
- `docs/frontend/sandicts-deployment-environments.md` and `docs/frontend/sandicts-frontend-tech-decisions.md` — environments, promotion, and recovery.

## Deliverables

- Branches `develop` (default) and `main` on GitHub, with rulesets equal to the current ones; `developer`, `staging`, and `master` removed.
- GitHub environments that accept only `develop` for preview and only `main` for production.
- The workflows, templates, documents, and repository map of `Inputs`, with the new names and one promotion from `develop` to `main`.

## Subtasks

- [ ] Compare the three branches again, and stop if `staging` or `master` has a file change that `developer` lacks.
- [ ] Record the current rulesets, environment rules, and branch commits in the pull request, for the rollback.
- [ ] Rename `developer` to `develop` and `master` to `main`, and set `develop` as the default branch.
- [ ] Point the rulesets and the environment rules to the new names.
- [ ] Update the workflows, so that `main` accepts promotions from `develop` and hotfix branches, and `develop` accepts `main` after a release.
- [ ] Update the templates, the documents, and the repository map.
- [ ] Check that the preview domain in Vercel is not tied to `staging`. Ask the owner to change it if it is.
- [ ] Check that open pull requests target `develop`, then delete `staging`.

## Validation

- `gh api repos/fradelli/nextjs-suna-app/branches --jq '.[].name'` lists `develop` and `main` and none of the old names.
- `git grep -nwE "developer|staging|master" -- .github docs CLAUDE.md README.md orval.config.ts` returns only addresses of other repositories and sites, and text that does not name a branch of this repository.
- Governance rejects a pull request to `main` from a task branch that is not a hotfix.
- The merge into `develop` deploys the preview, and the preview address answers.
- `npm run skill:check -- <this checkout>` passes in the playbook clone.

## Acceptance criteria

- [ ] The default branch is `develop`, and `main` holds the commit that `master` had.
- [ ] `developer`, `staging`, and `master` no longer exist on GitHub.
- [ ] `develop` and `main` change only through pull requests with the required checks.
- [ ] CI passes on a pull request to `develop`.
- [ ] A merge into `develop` deploys the preview.

## Out of scope

- The first promotion to `main`, which deploys production.
- A `CHANGELOG.md` in the frontend, which the standard asks for and the repository does not have.
- The branches of the NestJS API, which the C# API replaces. Its contract address keeps `developer`.

## Risks

- SU-E16-T02 and SU-E03-T01 change the same workflows. Finish one task before another starts.
- Local clones and worktrees keep the old names. Tell the other sessions before the rename.

## Rollback

- Rename the branches back, recreate `staging` from the recorded commit, restore the recorded rulesets and environment rules, and revert the pull request.

## Result

Not started.
