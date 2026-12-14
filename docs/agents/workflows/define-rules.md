# Define rules

## Role

Turn ambiguous domain behavior into rules with examples and explicit decisions.

## Use when

Briefing or refinement exposes undefined terms, state transitions, permissions, invariants, or error behavior that changes acceptance criteria.

## Do not use when

The behavior is already specified and only implementation details remain. Use `plan-task` for task decomposition and `refine-task` for readiness.

## Inputs

The relevant brief or task, existing product rules and glossary if present, and the code or tests that currently express the behavior.

## Steps

1. Identify the concepts and actors in the disputed behavior. Read existing definitions before inventing terms. Distinguish observed implementation from approved product behavior; neither silently overrides the other.
2. For each rule, state its trigger, preconditions, result, and exceptions, the fields of the [business rule format](../../../standards/general/playbook-integration.md#writing-a-rule). Exercise a normal example and a meaningful boundary or failure example. Include permissions, repeated operations, and offline behavior only where the feature makes them relevant.
3. Surface contradictions with source paths. Use `clarify-decisions` for unresolved product choices; do not choose a policy simply because existing code happens to implement it.
4. Write approved rules in the playbook, in the area file under `projects/<project>/business-rules/` that owns them, or in the task's Expected behavior section when the scope is task-local. Keep a glossary for terms only. Propose an ADR only for a consequential tradeoff whose reason would otherwise be lost. If ownership is unclear, propose a destination to the owner before writing a new canonical rule document.
5. Link each accepted rule to an observable acceptance example. Return unresolved choices to briefing or refinement; do not start implementation with invented rules.

## Done when

Each behavior in scope has a precise rule and a verifiable example, and any contradiction or owner decision is either resolved with evidence or explicitly pending.

## Output

Rules in the [business rule format](../../../standards/general/playbook-integration.md#writing-a-rule): status, rule, trigger, preconditions, result, exceptions, decision, and an examples table, with unresolved differences in `discrepancies.md`. Return links to their canonical location rather than copying them into multiple documents.

## Stop and ask

An unresolved business rule, a contradiction between sources, or an unclear rule owner needs a decision. Existing authorization remains valid.

## Standards

- [Rule ownership](../../../standards/general/playbook-integration.md#where-a-new-rule-goes).
- [Writing standard](../../../standards/general/writing.md).
- [Sources and license](../references/skill-sources.md).
