---
id: KZ-E08-T06
epic: KZ-E08
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E08-T02, KZ-E15-T08]
external: [Owner confirms the production database location, Owner provides production Google and email credentials]
---

# Prepare the API production

## Objective

Prepare the production environment of the C# API without releasing the MVP.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — Auth schema and VPS deployment sequence.
- `docs/operations/auth-deploy.md` — deploy and rollback procedure from KZ-E15-T08.
- `.github/workflows/` — preview deploy to extend.
- The evidence of KZ-E08-T02.

## Deliverables

- The production Auth environment, its deploy workflow, and `docs/operations/auth-deploy.md` updated with the production database handoff, provider settings and rollback evidence.

## Subtasks

- [ ] Provision or verify the production PostgreSQL before applying Auth migrations. If shared, hand the database coordinates to KZ-E08-T03 for Prisma setup. If separate, record which Prisma database the web task provisions.
- [ ] Create the production Auth roles, the rate-limit secret, and the persistent keys that protect the Google sign-in state. Configure Google and email through the production secret store and record the provider settings without secret values.
- [ ] Restrict the accepted origin to the Kaizen production address.
- [ ] Keep public signup off. Verify the operator procedure for provisioning the verified owner and record the method flags for KZ-E08-T03 to check with the deployed web app.
- [ ] Apply only Auth migrations before the deploy and verify the Auth roles cannot write outside their schema.
- [ ] Deploy only a commit approved in preview.
- [ ] Back up the API schema and restore it once.

## Validation

- The health endpoints answer at the production address.
- A restored backup of the API schema has the same row counts as its source.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] Production uses database roles, keys, and credentials that no other environment uses.
- [ ] The deploy refuses a commit without preview evidence.
- [ ] The checklist records a restored backup and a rollback.
- [ ] The production API is ready before the web app points to it, with separate credentials and a closed public-signup gate.

## Out of scope

- The Next.js production: KZ-E08-T03.

## Result

Not started.
