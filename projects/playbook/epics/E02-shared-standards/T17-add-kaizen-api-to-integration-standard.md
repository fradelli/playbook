---
id: PB-E02-T17
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add the Kaizen API to the integration standard

## Objective

The integration standard lists `fradelli/dotnet-kaizen-api` with its project, prefix, playbook path, and place in the local workspace.

## Context

KZ-E15-T02 created `fradelli/dotnet-kaizen-api`, and its `CLAUDE.md` already has the Playbook section. The integration standard does not list the repository yet. This change is a separate task because KZ-E15-T02 belongs to the API repository.

## Authorization

On 2026-12-26, the session that delivers KZ-E15-T02 asked for this change to be planned and implemented in one pull request, as in the fast track. The owner confirms the task and its `P1` level by merging that pull request.

## Inputs

- `standards/general/playbook-integration.md` — the repository table and the section "Local workspace". `fradelli/dotnet-suna-api` is the model.
- `fradelli/dotnet-kaizen-api: CLAUDE.md` — section "Playbook", with the values the table must match.

## Deliverables

- `standards/general/playbook-integration.md` with the repository in the repository table, in the workspace tree under `kz/`, and in the `kz/` row of the workspace table.

## Subtasks

- [ ] Add the row to the repository table.
- [ ] Add the checkout to the workspace tree.
- [ ] Name the repository in the `kz/` row of the workspace table.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`; each passes.
- Resolve `../../pb/playbook` from the main checkout `kz/dotnet-kaizen-api`, and check that it reaches the playbook main checkout.
- Compare the new table row with the Playbook section of `fradelli/dotnet-kaizen-api: CLAUDE.md`; the values match.

## Acceptance criteria

- [ ] The repository table lists `fradelli/dotnet-kaizen-api` with `kaizen`, `KZ`, and `../../pb/playbook`.
- [ ] The workspace tree shows `dotnet-kaizen-api/` under `kz/`.
- [ ] The `kz/` row of the workspace table names both Kaizen repositories.

## Out of scope

- Changing `fradelli/dotnet-kaizen-api`, which KZ-E15-T02 delivers.

## Result

Not started.
