---
id: KZ-E08-T03
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E08-T02, KZ-E08-T06, KZ-E05-T05]
---

# Prepare production

## Objective

Prepare the production database, variables, branch, and configuration without releasing the MVP.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md`: privacy and operations decision.
- `docs/operations/BACKUP-AND-RESTORE.md`: backup rules.
- `.github/workflows/`: pipelines to adjust.
- `prisma/migrations/`: migrations to apply.
- Approved evidence from preview and from KZ-E08-T02.

## Deliverables

- Configured production environment and release checklist.

## Subtasks

- [ ] Associate `master` with production.
- [ ] Create a database and secrets exclusive to production.
- [ ] Connect the Next.js production deployment to the C# API from KZ-E08-T06 and confirm the paired origins and Google redirect address.
- [ ] Keep the public-signup switch disabled for production setup.
- [ ] Apply migrations and load the shared exercise library in a controlled way.
- [ ] Run CI on the promoted SHA and require evidence from preview.
- [ ] Deploy to the VPS a container image built in CI.
- [ ] Confirm the production address, logs, external backup, and operational limits.

## Validation

- Inspect the production settings on the VPS and the pipeline variables without printing secret values.

## Acceptance criteria

- [ ] Production on the VPS is deployed only from `master`.
- [ ] Production uses a database and secrets that no other environment uses.
- [ ] The release checklist lists the production address, the external backup, and the CI and preview evidence required to promote.

## Result

Not started.
