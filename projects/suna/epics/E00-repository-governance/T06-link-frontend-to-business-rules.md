---
id: SU-E00-T06
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [PB-E00-T03, SU-E00-T01]
---

# Link the Suna frontend to the playbook business rules

## Objective

The frontend README links to the live Suna business rules, and no frontend document points to `fradelli/sandicts-docs`.

## Context

The API enforces the rules. The frontend reads available actions from the API contract and handles API refusals, so it links the live index without a pin.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — section "Business rules", subsection "Linking an app repository".
- `fradelli/playbook: projects/suna/business-rules/README.md` — the live index.
- `README.md` — the root entry point.
- `docs/README.md` — the documentation index.

## Deliverables

- `README.md` with a link to the live Suna index.
- `docs/README.md` routing to the README link.
- No reference to `fradelli/sandicts-docs` left in current documents.

## Subtasks

- [x] Add the live link to `README.md`.
- [x] Route `docs/README.md` and other entry points to the README link.
- [x] Replace each reference to `fradelli/sandicts-docs` found with `rg -n "sandicts-docs"`.

## Validation

- Open the live link; it resolves.
- Run `rg -n "sandicts-docs"`; it finds no current reference.
- Run the frontend checks in `package.json`; they pass.

## Acceptance criteria

- [x] `README.md` links to `projects/suna/business-rules/README.md` on the playbook `main`.
- [x] `docs/README.md` sends readers to the README link.
- [x] No current document references `fradelli/sandicts-docs`.

## Out of scope

- Changing frontend behavior to match a rule.

## Result

Done on 2026-12-22.

- https://github.com/fradelli/nextjs-suna-app/pull/91 (`21562d7`): `README.md` links to the live index, and `docs/README.md` and `docs/ai/index.md` route to it.
- Evidence: the live link returns 200, the search for `sandicts-docs` finds nothing on `developer`, and the six required CI checks passed.
