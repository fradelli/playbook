# SU-E00 — Repository governance

## Expected outcome

Both Suna repositories take tasks from the playbook, guide Claude and Codex to it, and accept their branches in CI.

## Scope

- Agent instructions that point to the playbook.
- CI governance for `SU-` task IDs and one branch prefix per agent.
- Pull request templates and delivery documents that match the CI rules.
- Pre-commit code gate in the frontend, with the same validations as Kaizen.
- Repository map and entry points of the delivery pipeline in the frontend.

## Out of scope

- Renaming the long-lived branches or changing the release flow.
- A pre-commit gate in the API, whose backend moves to C# later.
- Relocating the Suna product documents, which is [PB-E00-T03](../../../playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md).
- Translating documents, which [PB-E01-T03](../../../playbook/epics/E01-project-migration/T03-create-suna-roadmap.md) plans.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E00-T01](T01-connect-frontend-to-playbook.md) | PB-E02-T08 | The frontend points to the playbook and accepts `SU-` work |
| [SU-E00-T02](T02-connect-api-to-playbook.md) | PB-E02-T08 | The API points to the playbook and accepts `SU-` work |
| [SU-E00-T03](T03-add-pre-commit-gate.md) | SU-E00-T01 | Frontend commits with lint or type errors are rejected locally |
| [SU-E00-T04](T04-add-repository-map-and-delivery-entry-points.md) | PB-E05-T10, SU-E00-T01 | Sessions in this repository reach the shared delivery pipeline |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] A `claude/SU-` or `codex/SU-` pull request passes Governance in each repository.
