# Clarify decisions

## Role

Resolve the choices that prevent the current task stage from proceeding.

## Use when

- A brief, rule, design, or acceptance criterion admits materially different outcomes.
- The user asks to challenge an idea or invokes the interview behavior of `grill-me`.

## Do not use when

- A fact can be established from the repository or a primary source: investigate it first.
- The task already settles the choice, or a routine implementation choice fits the approved scope.

## Inputs

The current question, its affected criterion, prior decisions, and the relevant evidence. Read only the sources needed to separate facts from choices.

## Steps

1. List the unresolved choices and their dependencies. Remove questions answered by existing decisions. Research factual unknowns before asking the owner.
2. Ask a small round of independent questions that can be answered now, with a recommendation and its tradeoff. Defer questions that depend on an unanswered choice. Use concrete examples; avoid forcing agreement by phrasing every answer as yes.
3. Continue independent work while a decision is pending. Do not implement behavior whose answer is still missing, and do not treat silence as approval.
4. Record each answer with its scope and source in the current brief or task decision section. Use `update-roadmap` for roadmap edits. Use `define-rules` when the answer changes domain behavior.
5. Return the resolved choices and remaining blockers to the calling stage. Stop asking once the decisions needed for that stage are settled; unrelated possibilities belong outside its scope.

## Done when

Every choice needed by the calling stage has an answer from the owner or an existing authoritative decision, or an explicit pending question prevents dependent work.

## Output

A compact decision list: question, decision or pending state, reason, affected criterion, and evidence. This is input to the calling stage, not a second task-status store.

## Stop and ask

Ask only for choices the evidence does not settle. Reuse authorization already granted. A larger scope or a new dependency returns to the owner under the delivery contract.

## Standards

- [Owner decisions](../delivery-pipeline.md#owner-decisions).
- [Writing standard](../../../standards/general/writing.md).
- [Sources and license](../references/skill-sources.md).
