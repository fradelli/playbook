---
id: SU-E00-T05
epic: SU-E00
project: suna
repository: fradelli/nestjs-suna-api
depends_on: [PB-E00-T03, SU-E00-T02]
---

# Link the Suna API to the playbook business rules

## Objective

The API README links to the live Suna business rules and pins the revision the API implements, and no API document points to `fradelli/sandicts-docs`.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — section "Business rules", subsection "Linking an app repository".
- `fradelli/playbook: projects/suna/business-rules/README.md` — the live index and its rule IDs.
- `README.md` — the root entry point.
- `docs/ai/business/README.md` — the business entry point for agents.

## Deliverables

- `README.md` with a link to the live Suna index and a pinned link to the full SHA of the merged playbook commit the API implements.
- `docs/ai/business/README.md` routing to the README links.
- No reference to `fradelli/sandicts-docs` left in current documents.

## Subtasks

- [ ] Choose the merged playbook commit whose rules match the API behavior.
- [ ] Add the live and pinned links to `README.md`.
- [ ] Route `docs/ai/business/README.md` and other entry points to the README links.
- [ ] Replace each reference to `fradelli/sandicts-docs` found with `rg -n "sandicts-docs"`.

## Validation

- Open the live and pinned links; both resolve, and the pinned SHA is on `fradelli/playbook` `main`.
- Run `rg -n "sandicts-docs"`; it finds no current reference.
- Run the API checks in `package.json`; they pass.

## Acceptance criteria

- [ ] `README.md` links to `projects/suna/business-rules/README.md` on `main` and to the same file at a full merged playbook SHA.
- [ ] `docs/ai/business/README.md` sends readers to the README links.
- [ ] No current document references `fradelli/sandicts-docs`.

## Out of scope

- Adding rule IDs to existing tests; new and changed tests cite them from now on.
- Changing API behavior to match a rule.

## Result

Cancelled. The C# API replaces the NestJS API (owner decision, 2026-12-15); SU-E04-T06 links the C# API to the business rules.
