---
id: KZ-E00-T21
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E00-T23]
---

# Run CI after merges to the long-lived branches

## Objective

Run the CI workflow on pushes to `develop` and `main`, so the merged result is validated as the CI/CD decision requires.

## Context

Finding from the repository sweep of 2026-11-24 on `developer` (`67443f0`).

- `.github/workflows/ci.yml` triggers only on `pull_request`.
- `docs/decisions/CI-CD-GOVERNANCE.md` and `.github/PULL_REQUEST_TEMPLATE/release-promotion.md` state that deployment starts only after the merge and the post-merge CI.
- The `Governance` job reads `pull_request` from the event and cannot run on `push` as it is.
- KZ-E00-T23 renames the long-lived branches to `develop` and `main` first, so this task uses the new names.

## Inputs

- `.github/workflows/ci.yml` — triggers, `concurrency` group, and the `Governance` job.
- `docs/decisions/CI-CD-GOVERNANCE.md` — section "CI de pull request" and the post-merge requirement.
- `scripts/validate-governance.mjs` — behavior when the event has no `pull_request`.

## Deliverables

- `.github/workflows/ci.yml` triggered by `push` to both branches, with `Governance` skipped on `push`.
- A `concurrency` group that works for both event types.
- `docs/decisions/CI-CD-GOVERNANCE.md` describing the post-merge run.

## Subtasks

- [ ] Add the `push` trigger for `develop` and `main`.
- [ ] Skip `Governance` on `push` and keep it required on pull requests.
- [ ] Fix the `concurrency` group, which uses the pull request number.
- [ ] Update the CI/CD decision.

## Validation

- After the merge of this task's pull request, a CI run with event `push` appears for `develop` and every job except `Governance` passes.

## Acceptance criteria

- [ ] A merge into `develop` starts a CI run with event `push`.
- [ ] That run executes every job except `Governance`, and they pass.
- [ ] Pull request runs still execute `Governance`.

## Result

Not started.
