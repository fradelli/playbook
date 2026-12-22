---
id: SU-E04-T06
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [PB-E00-T03, SU-E04-T01]
---

# Link the C# API to the business rules

## Objective

The API README links to the live Suna business rules and pins the revision the API implements.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — section "Business rules", subsection "Linking an app repository".
- `fradelli/playbook: projects/suna/business-rules/README.md` — the live index.

## Deliverables

- `README.md` with the live link and a link pinned to a full playbook SHA.
- `CLAUDE.md` with the rule that new and changed tests cite `SU-BR-` IDs.

## Subtasks

- [ ] Choose the merged playbook commit whose rules match the API.
- [ ] Add both links and the test rule.

## Validation

- Open both links; the pinned SHA is on `main` of `fradelli/playbook`.

## Acceptance criteria

- [ ] `README.md` links to the live index and to the same file at a full SHA.
- [ ] `CLAUDE.md` says how a test cites a rule.

## Result

Not started.
