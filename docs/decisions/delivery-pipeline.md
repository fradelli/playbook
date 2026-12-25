# Delivery pipeline decision

Records why the [delivery pipeline contract](../agents/delivery-pipeline.md) has its current shape, for whoever changes it later.

- **Status:** approved by the owner on 2026-12-01.
- **Date:** 2026-12-01
- **Task:** PB-E05-T01

## Decided before the contract

- 2026-12-01: deliveries follow ordered skills, from planning a task to its review. Each skill has one role.
- 2026-12-01: skills follow the standards of the project: semantics, clean code, organization, separation of responsibilities, and gates.
- 2026-12-01: private references are read for structure only. The contract and the skills are written from scratch.

## Approved with the contract

The owner approved these five decisions on 2026-12-01.

| Decision | Choice | Reason | Rejected options |
| --- | --- | --- | --- |
| Documentation-only tasks | Skip Implement, Test, and Record | Their change is the document, and the gates of the map still run | The full path: three stages with nothing to deliver. No pipeline: these tasks also need a plan, evidence, and review |
| Reaching the skills from another repository | One short entry point, `fradelli`, per agent in each repository, which reads the workflows in the playbook clone | One copy of the procedure, and one file to keep in each repository | Copies of the skills: they drift apart. Global skills in the user folder: they are not versioned and do not reach other machines. A plugin: one more thing to publish before the pilot proves the skills |
| Resuming a delivery | Derive the stage from Git, the pull request, and the roadmap, and keep working notes in an ignored `.delivery/` folder | The roadmap stays the only status. A lost note costs one repeated stage | A status file in Git: a second source that diverges. Notes inside the Git directory: an agent whose sandbox protects that directory cannot write them |
| What starting a delivery authorizes | Status edits, branch, commits, push, and pull request. Merge, release, publication, and review posts always ask | Each of these can be undone before the merge, and CI and review need a pull request | Asking before each step: the owner becomes part of every stage. Merging on green CI: CI does not judge scope |
| When a change plan needs approval | Only when it has an open decision, a change of scope, a new dependency, or a sensitive path that the task does not name | A plan without any of these only repeats the approved task | Always: one interruption per task, even for small ones. Never: scope changes would pass unseen |

## Choices inside the contract

| Choice | Reason |
| --- | --- |
| The changelog comes before Verify | The evidence covers every file of the pull request |
| Review comes after the pull request (reversed on 2026-12-25, below) | The reviewer sees the CI result and the text that the owner will read |
| A `fix` writes its test first | The test shows the defect before the correction hides it |
| One map for each repository | The stages stay the same when commands, branches, or stacks change |
| Two rounds without progress stop the loops | A third attempt with the same information seldom ends differently, and the owner can add information |
| No skill for NestJS | The Suna API moves to C# later |

## Walkthrough

Each input comes from the stage before it, or from the task.

| Stage | KZ-E12-T22: close the gaps in the layer validator | DS-E00-T12: add the breaking change checklist |
| --- | --- | --- |
| Refine | Confirms the four cases in the current code. Nothing to ask | Confirms the two documents and the template |
| Start | Branch from `developer`; baseline of the code gates | Branch from `main`; baseline of `format:check` |
| Plan the change | `tooling`: two script files, and one fixture per rule | `documentation`: two files, and one check per item |
| Implement | Parser, rules, and cycle detection | Skipped |
| Test | Rejected and accepted fixtures, proven with planted errors | Skipped |
| Document | The sections that describe the check | The checklist and its link |
| Record | Entry in `CHANGELOG.md` | Skipped, and the pull request says why there is no Changeset |
| Verify | `structure:check`, `test:ci-scripts`, and the four cases | `format:check`, `git diff --check`, and the checklist applied to the last release |
| Propose | Pull request to `developer` | Pull request to `main` |
| Review | Layer rules, criteria, and the risk of false positives | Criteria and release classes |
| Finish | `Result` with the stage record of the pilot | `Result` with the outcome of the checklist |

The walkthrough changed the contract in two points: Record writes a reason when there is no entry, and a documentation task gives its change to Document.

## Changed after the contract

The owner approved these changes on 2026-12-02, in PB-E05-T09.

| Change | Reason |
| --- | --- |
| `fradelli` comes before the stage skills, and runs a stage whose skill is planned from its row in the contract | The orchestrator guides deliveries from the first task, and each later skill task only switches its stage to the skill |
| A Brief stage, with `write-brief`, comes before Plan the task | An idea needs its problem, outcome, and open decisions settled with the owner before it becomes a task |
| The orchestrator proposes skill changes and new skills at Finish, and never edits a skill during a delivery. A new skill needs the same manual work in two deliveries and no owner in the catalog | Skills improve with use, rules do not change in the middle of a delivery, and two skills never own the same output |
| `.delivery/` artifacts have fixed file names and header lines, and a branch without a baseline returns to Start | `scripts/delivery-state.mjs` decides the stage from these facts, so the agent judges only the rest |
| The Kaizen pilot also waits for the stage skills | A pilot with only the orchestrator would not test the skills it exists to correct |
| The orchestrator is named `fradelli`, the Fradelli agent, instead of `deliver-task`, and its workflow is `docs/agents/workflows/fradelli.md` | The owner asked for an agent name. `playbook` is taken by a user skill for other projects, and the skill check requires the workflow file to carry the skill name |

The owner approved this change on 2026-12-25, in PB-E05-T10.

| Change | Reason |
| --- | --- |
| Review comes before Propose | The owner asked for it in each delivery before the pilot and in the pilot. The pull request opens with its corrections already made. In exchange, the reviewer sees neither the CI result nor the pull request body |

## Limits

- KZ-E12-T22 was the first real delivery. [Its record](delivery-pipeline-pilot.md) lists what it corrected.
- The same process does not make two agents reason alike. The contract compares outputs and evidence.
- Discovery of `fradelli` in a new Claude session and in a new Codex session is checked when each repository adopts it.
- Whether the sandbox of an agent can write `.delivery/` and read the playbook clone depends on the permissions of its session.
