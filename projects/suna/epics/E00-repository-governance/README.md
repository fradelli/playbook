# SU-E00 — Repository governance

## Expected outcome

Both Suna repositories take tasks from the playbook, guide Claude and Codex to it, and accept their branches in CI.

## Scope

- Agent instructions that point to the playbook.
- CI governance for `SU-` task IDs and one branch prefix per agent.
- Pull request templates and delivery documents that match the CI rules.

## Out of scope

- Renaming the long-lived branches or changing the release flow.
- Relocating the Suna product documents, which is [PB-E00-T03](../../../playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md).
- Translating documents, which [PB-E01-T03](../../../playbook/epics/E01-project-migration/T03-create-suna-roadmap.md) plans.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E00-T01](T01-connect-frontend-to-playbook.md) | PB-E02-T08 | The frontend points to the playbook and accepts `SU-` work |
| [SU-E00-T02](T02-connect-api-to-playbook.md) | PB-E02-T08 | The API points to the playbook and accepts `SU-` work |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] A `claude/SU-` or `codex/SU-` pull request passes Governance in each repository.
