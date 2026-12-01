---
id: KZ-E15-T08
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T04]
external: [Owner approves the API hosting]
---

# Publish the API preview

## Objective

Publish the C# API at a stable preview address with repeatable deploy and rollback.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — hosting comparison.
- `fradelli/nestjs-suna-api: .github/workflows/cd-preview.yml` — deploy of an immutable commit.
- `fradelli/nestjs-suna-api: docs/ai/ci-cd/render-free-deployment.md` — free hosting rules and cold start.
- `fradelli/playbook: standards/general/branches-and-releases.md` — environments and promotion.

## Deliverables

- A container image and a deploy workflow for the approved hosting.
- Preview database access, signing keys, and email and Google credentials in the host secret store.
- A deploy and rollback procedure under `docs/operations/`.

## Subtasks

- [ ] Build the image to run without a privileged user.
- [ ] Give the API a database role limited to its schema.
- [ ] Apply migrations before the deploy.
- [ ] Deploy the exact commit that CI approved.
- [ ] Measure the first answer after inactivity.
- [ ] Run one rollback.

## Validation

- The health endpoints answer at the preview address.
- A sign-in request with an invited test account succeeds at the preview address.
- The API database role cannot write to a Prisma table.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] The preview serves the commit that CI approved.
- [ ] The preview uses secrets and a database that production does not use.
- [ ] The procedure records the time of the first answer after inactivity.
- [ ] A rollback returns the previous commit to the preview address.

## Out of scope

- Production: KZ-E08-T06.

## Result

Not started.
