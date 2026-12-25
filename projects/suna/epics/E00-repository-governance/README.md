# SU-E00 — Repository governance

## Expected outcome

The Suna frontend takes tasks from the playbook, guides Claude and Codex to it, and accepts their branches in CI. The C# API does the same from its first commit, in [SU-E04](../E04-csharp-api/README.md).

## Decisions

- 2026-12-25, owner: the frontend uses `develop` and `main`, without `staging`. SU-E00-T09 applies the change.
- 2026-12-15, owner: the C# API replaces the NestJS API. SU-E00-T02 and SU-E00-T05 are cancelled; SU-E04-T01 and SU-E04-T06 replace them.

## Scope

- Agent instructions that point to the playbook.
- CI governance for `SU-` task IDs and one branch prefix per agent.
- Pull request templates and delivery documents that match the CI rules.
- Pre-commit code gate in the frontend, with the same validations as Kaizen.
- Repository map and entry points of the delivery pipeline in the frontend.
- The link from the frontend to the Suna business rules in the playbook.
- Frontend documents in English.
- Dependency advisories that block the frontend CI.
- The long-lived branches and the release flow of the frontend.

## Out of scope

- The API repositories.
- Publishing the Suna business rules, which is [PB-E00-T03](../../../playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md).

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E00-T01](T01-connect-frontend-to-playbook.md) | PB-E02-T08 | The frontend points to the playbook and accepts `SU-` work |
| [SU-E00-T02](T02-connect-api-to-playbook.md) | PB-E02-T08 | The API points to the playbook and accepts `SU-` work |
| [SU-E00-T03](T03-add-pre-commit-gate.md) | SU-E00-T01, SU-E16-T02 | Frontend commits with lint or type errors are rejected locally |
| [SU-E00-T04](T04-add-repository-map-and-delivery-entry-points.md) | SU-E00-T01 | Sessions in this repository reach the shared delivery pipeline |
| [SU-E00-T05](T05-link-api-to-business-rules.md) | PB-E00-T03, SU-E00-T02 | The API links to the live rules and pins the revision it implements |
| [SU-E00-T06](T06-link-frontend-to-business-rules.md) | PB-E00-T03, SU-E00-T01 | The frontend links to the live rules |
| [SU-E00-T07](T07-translate-frontend-documents.md) | SU-E00-T01 | The frontend documents are in English |
| [SU-E00-T08](T08-remediate-selector-parser-advisory.md) | SU-E00-T01 | The required dependency audit passes |
| [SU-E00-T09](T09-adopt-develop-and-main-release-flow.md) | PB-E02-T07 | The frontend releases from `develop` to `main` |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task that is not `CANCELLED` is `DONE`.
- [x] A `claude/SU-` or `codex/SU-` pull request passes Governance in the frontend.
