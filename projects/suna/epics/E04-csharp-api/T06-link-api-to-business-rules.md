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

- [x] Choose the merged playbook commit whose rules match the API.
- [x] Add both links and the test rule.

## Validation

- Open both links; the pinned SHA is on `main` of `fradelli/playbook`.

## Acceptance criteria

- [x] `README.md` links to the live index and to the same file at a full SHA.
- [x] `CLAUDE.md` says how a test cites a rule.

## Result

Done on 2026-12-26 with [API PR #7](https://github.com/fradelli/dotnet-suna-api/pull/7), merged into `develop` as `0f18ab8`.

- The seven CI checks passed. Both links answer, and the pinned commit `1cf5a24` is on `main` of the playbook. It is the only commit that changes the rules.
- `CLAUDE.md` asks for the rule ID in a comment right above the test.
- SU-BR-075 counts characters, and the API counts UTF-16 units, so an emoji counts as two. The owner decides whether to change it.
