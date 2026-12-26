---
id: KZ-E08-T03
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E08-T02, KZ-E08-T06, KZ-E05-T05]
---

# Prepare production

## Objective

Prepare the Next.js production environment and connect it to the prepared C# API before the MVP release.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md`: privacy and operations decision.
- `docs/operations/BACKUP-AND-RESTORE.md`: backup rules.
- `fradelli/dotnet-kaizen-api: docs/operations/auth-deploy.md`: production Auth origins, redirect URI, and database handoff from KZ-E08-T06.
- `.github/workflows/`: pipelines to adjust.
- `prisma/migrations/`: migrations to apply.
- Approved evidence from preview and from KZ-E08-T02.

## Deliverables

- Configured production environment and release checklist.

## Subtasks

- [ ] Associate `master` with production.
- [ ] Use the shared PostgreSQL connection handed off by KZ-E08-T06. For separate databases, provision the approved Prisma database. Create production-only Prisma roles and web secrets.
- [ ] Connect the Next.js production deployment to the C# API from KZ-E08-T06 and confirm the paired origins and Google redirect address.
- [ ] Keep the public-signup switch disabled for production setup.
- [ ] Apply only Prisma migrations and load the shared exercise library. Verify Auth and Prisma roles are confined to their own tables.
- [ ] Run CI on the promoted SHA and require evidence from preview.
- [ ] Deploy to the VPS a container image built in CI.
- [ ] Compare the deployed web sign-in options with the API method flags recorded by KZ-E08-T06. Confirm each enabled method reaches the API and disabled methods are absent from the web entry points.
- [ ] Confirm the production address, logs, external backup, and operational limits.

## Validation

- Inspect the production settings on the VPS and the pipeline variables without printing secret values.
- Verify the deployed web and API method settings agree before the web release serves users.

## Acceptance criteria

- [ ] Production on the VPS is deployed only from `master`.
- [ ] Production uses a database and secrets that no other environment uses.
- [ ] Before the web release serves users, the production sign-in options match the API method flags recorded by KZ-E08-T06.
- [ ] The release checklist lists the production address, the external backup, and the CI and preview evidence required to promote.

## Result

Not started.
