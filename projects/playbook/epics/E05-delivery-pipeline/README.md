# PB-E05 — Delivery pipeline

## Expected outcome

Claude and Codex plan, refine, and deliver any task through the same ordered skills, each with one role and a done condition.

## Context

- Rules and gates exist, but each session chooses its own order of work.
- The proposed stages, which PB-E05-T01 details:

| Stage | Skill | Done when |
| --- | --- | --- |
| Plan a new task | `plan-task` | The task exists and no open task covers the same outcome |
| Close the gaps | `refine-task` | The task meets the definition of ready |
| Start | `start-task` | The branch, the baseline, and the status exist |
| Plan the change | `plan-change` | Each criterion has files and checks, with no open decision |
| Implement | `implement-change`, or the stack skill | The plan is done and nothing is outside it |
| Test and document | `write-tests`, `write-documentation` | Each new behavior has a test that failed before, and its document matches |
| Verify | `verify-change` | Each gate and criterion has evidence |
| Record and propose | `write-changelog`, `open-pull-request` | The pull request describes the final diff and CI has a result |
| Review | `review-pull-request` | No finding blocks the merge |
| Finish | `finish-task` | After the merge, the roadmap holds the proven result |

`deliver-task` runs the stages in order. Stack skills: `build-interface` and `change-component` for interfaces; `create-endpoint`, `add-integration`, `add-logging`, and `change-database` for C# APIs. `map-repository` writes the map that adapts the stages to a repository.

## Decisions

- 2026-12-01, owner: deliveries follow ordered skills, from planning to review, each with a defined role.
- 2026-12-01, owner: the private reference skills are the base when each skill is implemented. `local-references.md`, in the workspace root and outside every repository, says where they are.
- 2026-12-01, owner: reference skills are read for structure. Each skill here is written from scratch, in English, and copies no text, code, name, or address from them.
- 2026-12-01, owner: the Suna API moves to C# later, so there are no NestJS skills.
- 2026-12-01, owner: priority `P2`.

## Scope

- The stage contract, the skill catalog, the repository map, and their check by script.
- Skills that plan, refine, deliver, review, and finish a task.
- Skills for interfaces, for the design system, and for C# APIs.
- One pilot delivery in Kaizen, then the other repositories.

## Out of scope

- Automatic merge, release, or priority.
- Running agents from the roadmap viewer, which [PB-E03](../E03-roadmap-viewer/README.md) owns.
- A task for the Suna move to C#.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [PB-E05-T01](T01-define-delivery-pipeline-contract.md) | — | Stages, gates, skill catalog, and repository map are approved |
| [PB-E05-T02](T02-check-skills-by-script.md) | PB-E05-T01 | CI rejects a skill that breaks the contract |
| [PB-E05-T03](T03-create-task-planning-skills.md) | PB-E05-T02 | `plan-task` and `refine-task` take an idea to a task without gaps |
| [PB-E05-T04](T04-create-start-and-finish-skills.md) | PB-E05-T02 | `map-repository`, `start-task`, and `finish-task` open and close a delivery |
| [PB-E05-T05](T05-create-change-skills.md) | PB-E05-T04 | `plan-change`, `implement-change`, and `verify-change` take a task from criteria to evidence |
| [PB-E05-T06](T06-create-test-and-documentation-skills.md) | PB-E05-T05 | `write-tests` and `write-documentation` cover behavior and contracts |
| [PB-E05-T07](T07-create-changelog-and-pull-request-skills.md) | PB-E05-T04, PB-E02-T09 | `write-changelog` and `open-pull-request` describe the final diff |
| [PB-E05-T08](T08-create-review-skill.md) | PB-E05-T02, PB-E02-T09 | `review-pull-request` applies the review standard in a clean context |
| [PB-E05-T09](T09-create-delivery-orchestrator.md) | PB-E05-T03, PB-E05-T05, PB-E05-T06, PB-E05-T07, PB-E05-T08 | `deliver-task` runs the stages in order and resumes a delivery |
| [PB-E05-T10](T10-apply-pilot-findings.md) | KZ-E12-T22 | The skills carry the corrections from one real delivery |
| [PB-E05-T11](T11-create-frontend-skills.md) | PB-E05-T10, PB-E02-T03 | `build-interface` and `change-component` follow the frontend standards |
| [PB-E05-T12](T12-create-csharp-api-standard.md) | KZ-E15-T02, PB-E02-T03 | `standards/backend/csharp-api.md` holds the rules shared by every C# API |
| [PB-E05-T13](T13-create-csharp-skills.md) | PB-E05-T10, PB-E05-T12, KZ-E15-T03 | `create-endpoint`, `add-integration`, `add-logging`, and `change-database` follow the C# standard |

KZ-E00-T27 prepares the pilot, KZ-E12-T22 is the pilot, and DS-E00-T13 and SU-E00-T04 bring the other repositories in. Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] One task of Kaizen, one of the design system, and one of the Suna frontend were delivered through the pipeline.
- [ ] Every skill in the catalog passes `npm run skill:check`.
