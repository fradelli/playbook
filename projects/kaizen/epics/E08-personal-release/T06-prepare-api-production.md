---
id: KZ-E08-T06
epic: KZ-E08
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E08-T02, KZ-E15-T08]
---

# Prepare the API production

## Objective

Prepare the production environment of the C# API without releasing the MVP.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — hosting and secrets.
- `docs/operations/` — deploy and rollback procedure from KZ-E15-T08.
- `.github/workflows/` — preview deploy to extend.
- The evidence of KZ-E08-T02.

## Deliverables

- The production environment, its deploy workflow, and its checklist.

## Subtasks

- [ ] Create the production database role, signing keys, and email and Google credentials.
- [ ] Restrict the accepted origin to the Kaizen production address.
- [ ] Apply migrations before the deploy.
- [ ] Deploy only a commit approved in preview.
- [ ] Back up the API schema and restore it once.

## Validation

- The health endpoints answer at the production address.
- A restored backup of the API schema has the same row counts as its source.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] Production uses a database role, signing keys, and credentials that no other environment uses.
- [ ] The deploy refuses a commit without preview evidence.
- [ ] The checklist records a restored backup and a rollback.

## Out of scope

- The Next.js production: KZ-E08-T03.

## Result

Not started.
