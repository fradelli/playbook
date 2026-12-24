---
id: SU-E04-T09
epic: SU-E04
project: suna
repository: fradelli/nestjs-suna-api
depends_on: [SU-E04-T08]
external: [Owner archives the repository and removes its hosting resources]
---

# Retire the NestJS API

## Objective

The NestJS repository says it is replaced, and nothing depends on it.

## Inputs

- `openapi/suna-api.json` — the 11 product operations and the 2 health operations to account for.
- `README.md` — where the notice goes.
- `.github/workflows/` — deployments to stop.

## Deliverables

- `README.md` with a notice that points to `fradelli/dotnet-suna-api`.
- A replacement table in the pull request: each operation, its C# equivalent, and its differences.
- The deployment workflows removed.

## Subtasks

- [ ] Compare the 13 operations.
- [ ] List the integrations and hosting resources that still exist.
- [ ] Add the notice and remove the deployment workflows.

## Validation

- Each operation of `openapi/suna-api.json` has a row in the replacement table.

## Acceptance criteria

- [ ] `README.md` opens with the replacement notice.
- [ ] No workflow deploys the NestJS API.
- [ ] The list of hosting resources to remove is with the owner.

## Out of scope

- Deleting the legacy database, which needs its own owner decision.

## Result

Not started.
