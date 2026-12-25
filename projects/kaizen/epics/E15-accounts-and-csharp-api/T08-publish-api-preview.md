---
id: KZ-E15-T08
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T11]
external: [Owner approves the API hosting]
---

# Publish the API preview

## Objective

Publish the C# API at a stable preview address with repeatable deploy and rollback.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — hosting comparison.
- `fradelli/dotnet-suna-api: Dockerfile` and `.github/workflows/ci-pr.yml` — C# image and verification reference.
- `docs/authentication.md` and `openapi/kaizen-api.json` — three methods, switches, and provider prerequisites.
- `fradelli/playbook: standards/general/branches-and-releases.md` — environments and promotion.

## Deliverables

- A container image and a deploy workflow for the approved hosting.
- Preview database access, signing credentials, and email and Google configuration in the host secret store.
- `docs/operations/auth-deploy.md` with origins, Google redirect URI, sender DNS, flags, deployment, telemetry, and rollback.

## Subtasks

- [ ] Build the image to run without a privileged user.
- [ ] Give the API a database role limited to its schema.
- [ ] Apply migrations before the deploy.
- [ ] Deploy the exact commit that CI approved.
- [ ] Configure the preview Google client and SMTP sender. Check cookie forwarding and callback URLs against the approved Kaizen preview topology.
- [ ] Start with signup disabled. Enable it for a qualification window with synthetic preview data and check registration and existing account sign-in with each method.
- [ ] Measure the first answer after inactivity.
- [ ] Run one rollback.

## Validation

- The health endpoints answer at the preview address.
- The Google callback, magic-link delivery and consume, password enrollment and recovery, and session renewal pass against isolated preview data.
- The API database role cannot write to a Prisma table.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] The preview serves the commit that CI approved.
- [ ] The preview uses secrets and a database that production does not use.
- [ ] The tested rollout and rollback work for the Auth schema and sign-in switches across all three methods.
- [ ] The procedure records the time of the first answer after inactivity.
- [ ] A rollback returns the previous commit to the preview address.

## Out of scope

- Production: KZ-E08-T06.

## Result

Not started.
