---
id: SU-E04-T07
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T03]
external: [Owner creates the preview host resources and secrets]
---

# Deploy the C# API to preview

## Objective

The C# API answers at a stable preview address, and a failed deployment can be undone.

## Context

- By owner decision, the API runs in a container on the VPS, not on Render.
- Unknown: whether the preview database stays on Neon or moves to the VPS. The owner decides before this task starts.

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved stack, replacement rules, and hosting.
- `fradelli/nestjs-suna-api: docs/ai/ci-cd/render-free-deployment.md`, `.github/workflows/cd-preview.yml`, and `.github/workflows/rollback-preview.yml` — the Render flow of the NestJS API, as a reference for the migration, smoke, and rollback steps.
- `fradelli/nextjs-suna-app: docs/frontend/sandicts-deployment-environments.md` — origins and callback addresses.

## Deliverables

- A workflow that deploys the API container to the VPS, with a migration step, a smoke test, and a rollback workflow.
- `docs/operations/preview.md` with the variables by name, the backup, and the restore steps.

## Subtasks

- [ ] Add the deploy, migration, and smoke steps.
- [ ] Add the rollback.
- [ ] Restore a backup into an empty database and record the time.

## Validation

- Run one deployment, one rollback, and one restore, and link the runs in the pull request.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] `GET /sports` and the readiness endpoint answer at the preview address.
- [ ] A failed smoke test leaves the previous version online.
- [ ] A backup was restored into an empty database.

## Out of scope

- Production hosting.

## Risks

- Until the Suna domain is connected, the preview frontend and API are on different sites, so the refresh cookie needs `SameSite=None` on preview only.

## Result

Not started.
