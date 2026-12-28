# Refine a task

## Role

Close the factual gaps of a task and expose the decisions that prevent it from starting.

## Use when

A task is PLANNED, the state reader selects refinement, or evidence reveals a missing rule or acceptance criterion at a later stage.

## Do not use when

The task already meets readiness and no new evidence contradicts it. Use `write-brief` for an idea with no settled outcome, and the delivery stage for implementation work.

## Inputs

The selected task and its exact Inputs, project ACTIVE, the [definition of ready](../references/definition-of-ready.md), and targeted code and test evidence from the task repository.

## Steps

1. Check each readiness item against evidence, not just task prose. Read only the relevant dependency status and active change surface. Mark unavailable evidence unknown rather than passing it.
2. Classify each gap as fact to investigate, owner decision, or missing/open dependency. Name its source, affected criterion, and the file or decision that would close it.
3. Investigate factual gaps. For ambiguous domain behavior, use `define-rules`; for choices between valid outcomes, use `clarify-decisions`. When the task adds or tightens a check or a rule, measure what the repository does today against it, and record each conflict as existing code to fix, a known exception, or an owner decision about the rule. Keep independent investigation moving while an answer is pending.
4. Draft bounded corrections to Inputs, rules, criteria, or dependencies through `update-roadmap`. Reuse already approved decisions. A changed scope or dependency needs the owner's decision; do not silently redesign the task.
5. Ask for an independent reading when the task changes behavior or a screen, after its text is complete. Give a reader in a clean context the task and its Inputs only, without your explanations, and ask for three lists: statements that contradict each other or an Input, results that the text leaves incomplete, and states or failures that no criterion covers. Classify each answer as step 2 does, and discard one that an Input already answers. Read once more only when the correction changed a criterion. When no clean context is available, report the reading as not done. Done when each answer is closed, classified as a gap, or discarded with its source.
6. Report readiness separately from canonical status. A passing readiness audit does not authorize priority changes or promotion to READY. A request to start the named task already [promotes it](../delivery-pipeline.md#owner-decisions) once the audit passes; do not ask again. After the owner's promotion, let Fradelli re-read state and select Start.

## Done when

The refinement stage is complete only when every readiness item has passing evidence. A requested audit may return earlier with classified gaps and resolution actions, but it must report the stage as incomplete and must not advance delivery. Starting also requires an allowed canonical status and the owner's promotion decision.

## Output

A gap report with columns: readiness item, evidence, result, gap class, resolution. End with ready to propose or not ready, the remaining owner decisions, whether the independent reading ran, and the unchanged or explicitly authorized canonical status.

## Stop and ask

Product choices, new dependencies, shared-file overlap that cannot be separated, priority, or a promotion to READY that the owner has not given. Do not ask the owner to research facts the agent can inspect.

## Standards

- [Definition of ready](../references/definition-of-ready.md).
- [Roadmap workflow](update-roadmap.md).
- [Writing standard](../../../standards/general/writing.md).
- [Sources and license](../references/skill-sources.md).
