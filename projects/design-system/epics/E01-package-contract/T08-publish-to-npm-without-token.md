---
id: DS-E01-T08
epic: DS-E01
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Publish to public npm without a stored token

## Objective

The `Release` workflow publishes `@fradelli/ui` to public npm through npm Trusted Publishing, with no npm token in the repository secrets.

## Context

- On 2026-12-23 the publication of `0.10.0` failed: npm answered `404` to the `PUT` request made with `NPM_PUBLIC_PUBLISH_TOKEN`, saved on 2026-12-01.
- A token that can publish has to be renewed by hand, and whoever obtains it can publish from anywhere.
- With Trusted Publishing, GitHub issues a credential for one run, and npm accepts it only from the registered repository and workflow file.

## Decisions

- 2026-12-24, owner: stop renewing tokens and use Trusted Publishing. The owner created the connection in the package settings on npm: `fradelli/design-system`, `release.yml`, no environment. This promotes the task to `READY`.

## Inputs

- `.github/workflows/release.yml` — the `public-npm` job.
- `scripts/verify-publish-context.mjs` and `src/testing/publish-context.test.ts` — the publication guard.
- `src/testing/release-configuration.test.ts` — the permission checks.
- `docs/governance/releasing.md` — section "Public npm publication".

## Deliverables

- The `public-npm` job with `id-token: write` and no npm secret.
- The guard and its tests accept a manual run only with OIDC access.
- The runbook describes the connection and what breaks it.

## Subtasks

- [ ] Change the job, the guard, the tests, and the runbook.
- [ ] Publish `0.10.0` with the new job.
- [ ] Owner: delete the `NPM_PUBLIC_PUBLISH_TOKEN` secret and revoke the old token on npm.

## Validation

- CI `Validate package` passes on the pull request.
- The manual `Release` run for `0.10.0` publishes and passes the anonymous install check.

## Acceptance criteria

- [ ] `0.10.0` is on public npm, published by a run without a stored token.
- [ ] The repository has no npm token.

## Out of scope

- The GitHub Packages publication, which already uses the ephemeral `GITHUB_TOKEN`.
- Publishing to public npm from the automated flow without the manual run.

## Result

Not started.
