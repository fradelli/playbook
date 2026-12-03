# Write a brief

## Role

Turn an idea into a brief the owner can approve for task planning.

## Use when

The work starts from an idea, or the desired outcome and scope are not yet settled.

## Do not use when

An approved brief already covers the request: use `plan-task`. For a task with local gaps, use `refine-task` without repeating the entire discovery conversation.

## Inputs

The idea, existing decisions from the conversation, and targeted repository evidence about the current behavior. Search open tasks for the same outcome before drafting a new effort. If the target product cannot be identified from available context, ask for it and report that the targeted search is pending.

## Steps

1. Establish the problem, affected users, current behavior, and desired observable outcome. Look up facts the repository can answer instead of asking the owner.
2. Separate settled scope from open choices. Use `clarify-decisions` only for material unresolved choices, and `define-rules` when domain behavior needs examples or terminology.
3. Once the key choices are settled, draft the brief with problem, outcome, projects and repositories, scope, out of scope, rules or decision links, open decisions, and expected size (one task, several tasks, or an epic). Keep it proportional to the work; do not manufacture a long user-story inventory. During clarification rounds, show the current questions rather than repeating all eight incomplete brief fields.
4. Present the concrete brief for approval. If the owner has already approved the same scope, cite that decision rather than asking again. A change in scope needs renewed approval of the changed portion.
5. Hand the approved brief to `plan-task`. Keep the brief in the conversation until the task or epic captures it through `update-roadmap`; do not create a competing status file.

## Done when

The owner approved the stated scope and no decision needed to plan the task remains open. Otherwise report the brief as a draft and identify the missing decision.

## Output

A brief with the eight fields in step 3, plus the approval source and date when available. Unknown repositories or behavior remain explicit gaps rather than invented facts.

## Stop and ask

Scope, outcome, or product choices that evidence cannot settle. Do not advance an unapproved draft to task creation.

## Standards

- [Delivery stages](../delivery-pipeline.md#stages).
- [Writing standard](../../../standards/general/writing.md).
- [Sources and license](../references/skill-sources.md).
