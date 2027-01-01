# Fradelli orchestrator

## Role

Find the next justified step of an assigned task, run its skill, and verify the result before continuing. This workflow belongs to the agent, not the skill catalog.

## Use when

The owner starts, resumes, or asks about a Fradelli task, pull request, or idea, requests a mascot image, or asks for a prompt for an image, an image edit, or a video.

## Do not use when

Only status needs updating (`update-roadmap`), or the owner requests one specific available skill without orchestration.

## Inputs

The caller's request, repository path, stopping point, decisions and authorization; [shared rules](../rules.md) if not already loaded; the selected task and Inputs; its ACTIVE block. Resolve another repository's playbook path through its CLAUDE.md Playbook section from the main worktree.

## Steps

### 0. Answer a creative request

For any official mascot image, edit, or image prompt, use [fradelli-mascot](fradelli-mascot.md) before the general routes below. For a standalone request, return its output directly. Inside a larger task, use it for the mascot artwork and resume the calling stage.

When the owner asks for a prompt for an image, an image edit, or a video, choose the skill below, read its workflow, and return its output unchanged. Skip the steps after this one: the request needs no task, branch, or stage report. A request to change the code of a product is not a creative prompt request.

| Request | Route |
| --- | --- |
| A new image from an idea or a reference style | `write-image-prompt` |
| A change to an existing image, or the final frame of a video | `write-image-edit-prompt` |
| A video from an idea or from a first frame | `write-video-prompt` |

A separate agent context may not receive an image attached to the conversation. The caller sends its file path, or runs the skill in the conversation that holds the image. Never describe an image you did not see.

### 1. Locate the task and evidence

For an idea, search open task titles by outcome before creating work. Without a task, ask the owner whether to plan and implement now or only create the task ([fast track](../rules.md#fast-track)). Then use `write-brief`, then `plan-task` after approval. In the fast track, the request is the brief when it settles the scope, and delivery continues right after `plan-task`, on the planning branch in the playbook or beside it in another repository. For a PR, read its task ID. For a task, run `node scripts/delivery-state.mjs <ID> --repo <repository>` from this playbook. Resolve warnings; do not search old completed tasks to guess state.

The JSON is a stage candidate, not proof of semantic readiness. Inspect the selected task for an unresolved rule or decision that would change the work. Use `refine-task` when that evidence contradicts readiness. An existing branch does not settle a product question. For a task already DONE, follow its residual checkpoint instead of repeating delivery.

### 2. Route only the current need

Read the selected row of [Stages](../delivery-pipeline.md#stages) and its entry in [Skill catalog](../delivery-pipeline.md#skill-catalog), not every workflow. If available, read `docs/agents/workflows/<skill>.md` directly; host entry wrappers are for discovery, not another mandatory read. If planned, execute its contract row and repository rules, explicitly reporting the fallback.

| Evidence | Route |
| --- | --- |
| Existing backend feature needs tracing | `map-backend-feature` |
| Backend migration needs destination, parity and coexistence decisions | `plan-backend-migration` |
| Scope or outcome unsettled | `write-brief` |
| A material choice blocks the current stage | `clarify-decisions` |
| Domain behavior or terms conflict | `define-rules`, then return to the calling stage |
| Approved brief without a task | `plan-task` |
| Task readiness has gaps | `refine-task` |
| Delivery branch, artifacts, or PR | The state reader's stage, after checking its prerequisites |
| A request proposes or changes a user flow, screen, or interface element | Run [reuse-components](reuse-components.md) before the first proposal or wireframe, even for design-only work. Carry the decision into `plan-change` and implementation |
| A task or its delivery is reviewed, by a stage or by request | `reuse-components`, always: steps 1 to 3 for a task without code, steps 6 to 8 for finished code. Without interface code, report that in one line |
| A request proposes or changes anything in a database: a table, column, constraint, index, migration, seed, query, or transaction | Run [check-database](check-database.md) before the first proposal, even when the change is small. Carry the decision into `plan-change` and implementation |
| The owner asks whether a database has unneeded or repeated tables | The audit of `check-database`, by read-only queries |
| Observed skill friction or requested retrospective | `review-delivery` |

Helpers return to the calling stage; they do not promote roadmap status. Investigate factual uncertainty directly before asking product questions. For multiple assigned tasks, respect dependencies, owner priority and shared-file conflicts; execute sequentially unless independent work is explicitly delegated.

### 3. Execute and verify

Run the skill in this agent context. Read each stable source once; reread only after a relevant edit, a commit change, or evidence that it is stale. Load supporting references only when their condition applies. Delegate a bounded investigation or independent review when it warrants another context, not every stage by default. A handoff carries the task, branch, relevant paths and decisions, expected output, and permissions already granted; never assume hidden conversation history transfers.

At Start, update status and ACTIVE through `update-roadmap`. Use [Change classes](../delivery-pipeline.md#change-classes) for the stages after the change plan. Keep baseline, plan, evidence, and findings in `.delivery/<ID>/` with the headers from [Resuming a delivery](../delivery-pipeline.md#resuming-a-delivery). Do not create another status store.

Check the stage's done condition with evidence. Do not enter Propose with interface code and without the measured rows of `reuse-components` for the current commit, or with a database change and without the table of `check-database`. After a class stage, add its line to `.delivery/<ID>/stage-outputs.md`, with the output or the reason it has none, then re-run the state reader, which returns the next class stage without a line. Follow its warnings about branches it did not take. If it cannot advance, fix the missing or stale artifact. Stop after two rounds without progress. Retain a checkpoint on an owner decision; the caller relays it and resumes after an answer. The owner merges before Finish.

## Done when

The creative prompt is delivered, the requested stopping point is reached with evidence, or an explicit owner decision or inaccessible prerequisite prevents the next step. Report unfinished work as unfinished.

## Output

For a creative prompt, only the output of its skill. Otherwise, a concise report per stage: task and canonical status; stage and skill (or contract fallback); reason; evidence; next action and who acts. Report the execution mode once: native agent, generic subagent with the Fradelli definition, or current-context fallback. Claim delegation only after a tool confirms it.

## Stop and ask

Apply [Owner decisions](../delivery-pipeline.md#owner-decisions), reusing prior authorization. Ask about inaccessible repositories, ambiguous matching branches, or two rounds without progress. Record skill feedback; at Finish load `review-delivery` only when feedback exists or the owner requested a retrospective. Explicitly authorized skill-maintenance work is its own delivery, not an incidental rewrite during another task.

## Standards

- [Shared rules](../rules.md).
- [Delivery contract](../delivery-pipeline.md): read the current stage and relevant decisions, not the entire contract on every invocation.
- [Roadmap workflow](update-roadmap.md): load when a roadmap edit is required.
