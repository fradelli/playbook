# PB-E05 — Delivery pipeline

## Expected outcome

Claude and Codex plan, refine, and deliver any task through the same ordered skills, each with one role and a done condition.

## Context

- Rules and gates exist, but each session chooses its own order of work.
- The [contract](../../../../docs/agents/delivery-pipeline.md) holds the stages, the skill catalog, and the repository map.

## Decisions

- 2026-12-01, owner: deliveries follow ordered skills, from planning to review, each with a defined role.
- 2026-12-01, owner: the private reference skills are the base when each skill is implemented. `local-references.md`, in the workspace root and outside every repository, says where they are.
- 2026-12-01, owner: reference skills are read for structure. Each skill here is written from scratch, in English, and copies no text, code, name, or address from them.
- 2026-12-01, owner: the Suna API moves to C# later, so there are no NestJS skills.
- 2026-12-01, owner: priority `P2`.
- 2026-12-02, owner: the orchestrator comes first and runs a stage from its row in the contract until the stage skill exists. The pilot waits for the stage skills.
- 2026-12-02, owner: a delivery can start from a brief, and the orchestrator proposes changes to skills and new skills for the owner to decide.

- 2026-12-03, owner: public mattpocock/skills material may be copied or adapted with its license preserved. Private references remain structural only. Preparation skills and the routing optimization are delivered under PB-E05-T03, related to PB-E05-T09.

- 2026-12-29, owner: Fradelli also writes prompts for images, image edits, and videos. The three source skills keep their full content, in Portuguese, under new names.

## Scope

- The stage contract, the skill catalog, the repository map, and their check by script.
- Skills that write a brief, plan, refine, deliver, review, and finish a task.
- An orchestrator that finds the stage of a task, names its skill, and proposes changes to skills.
- Skills for interfaces, for the design system, and for C# APIs.
- Skills that write prompts for images, image edits, and videos, outside the delivery stages.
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
| [PB-E05-T03](T03-create-task-planning-skills.md) | PB-E05-T02 | Preparation skills and conditional helpers take an idea to a task without gaps; native Fradelli routing loads them by need |
| [PB-E05-T04](T04-create-start-and-finish-skills.md) | PB-E05-T02 | `map-repository`, `start-task`, and `finish-task` open and close a delivery |
| [PB-E05-T05](T05-create-change-skills.md) | PB-E05-T04 | `plan-change`, `implement-change`, and `verify-change` take a task from criteria to evidence |
| [PB-E05-T06](T06-create-test-and-documentation-skills.md) | PB-E05-T05 | `write-tests` and `write-documentation` cover behavior and contracts |
| [PB-E05-T07](T07-create-changelog-and-pull-request-skills.md) | PB-E05-T04, PB-E02-T09 | `write-changelog` and `open-pull-request` describe the final diff |
| [PB-E05-T08](T08-create-review-skill.md) | PB-E05-T02, PB-E02-T09 | `review-pull-request` applies the review standard in a clean context |
| [PB-E05-T09](T09-create-delivery-orchestrator.md) | PB-E05-T02 | `fradelli` finds the stage, names its skill, runs the stages in order, and resumes a delivery |
| [PB-E05-T10](T10-apply-pilot-findings.md) | KZ-E12-T22 | The skills carry the corrections from one real delivery |
| [PB-E05-T11](T11-create-frontend-skills.md) | PB-E05-T06, PB-E05-T10, PB-E02-T03 | `build-interface` and `change-component` follow the frontend standards |
| [PB-E05-T12](T12-create-csharp-api-standard.md) | PB-E02-T03, SU-E04-T02 | `standards/backend/csharp-api.md` holds the rules shared by every C# API |
| [PB-E05-T13](T13-create-csharp-skills.md) | PB-E05-T06, PB-E05-T10, PB-E05-T12, SU-E04-T02 | `bootstrap-csharp-api` and the four C# change skills align with the approved standard and receive runtime validation |
| [PB-E05-T14](T14-create-backend-planning-skills.md) | PB-E05-T02, PB-E05-T03 | Backend feature maps and migration plans precede application changes |
| [PB-E05-T15](T15-add-fast-track-and-main-sync.md) | — | The owner can plan and implement urgent work at once, and the main checkout is synced after every playbook merge |
| [PB-E05-T16](T16-add-react-frontend-review-checklist.md) | — | React reviews apply the shared checklist |
| [PB-E05-T27](T27-add-creative-prompt-skills.md) | — | Claude and Codex write image, image edit, and video prompts through Fradelli |
| [PB-E05-T28](T28-prove-shared-screens.md) | PB-E02-T16 | A screen or component that only looks shared is found before the pull request |
| [PB-E05-T29](T29-reuse-current-flow.md) | PB-E02-T16 | A proposal starts from the screen where the person already is |
| [PB-E05-T30](T30-correct-reuse-skill.md) | PB-E02-T16 | The reuse skill finds what it let pass in its first delivery |
| [PB-E05-T31](T31-block-unexplained-differences.md) | PB-E02-T16 | Two uses of one component never differ without a decision of the owner |
| [PB-E05-T32](T32-create-database-check-skill.md) | PB-E02-T16 | Every database change uses the smallest structure and keeps the data safe |

KZ-E00-T27 prepares the pilot, KZ-E12-T22 is the pilot, and DS-E00-T13 and SU-E00-T04 bring the other repositories in. Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] One task of Kaizen, one of the design system, and one of the Suna frontend were delivered through the pipeline.
- [ ] Every skill in the catalog passes `npm run skill:check`.
