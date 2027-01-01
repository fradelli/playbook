# Implement a change

## Role

Carry out the change plan within its file boundaries and the repository's rules.

## Use when

The change class reaches Implement, or verification returns a defect to implementation.

## Do not use when

The plan is missing or incomplete (`plan-change`), readiness is unresolved (`refine-task`), or the change is documentation only (`write-documentation`). Tests and evidence belong to `write-tests` and `verify-change`.

## Inputs

The change plan, task and baseline; the repository map, matching change-type rules, and current diff. For a fix, also receive the failing test evidence required by the class. Reuse the [code rules](../../engineering/code-semantics.md) and relevant repository rules already loaded.

## Steps

1. Confirm the planned branch, class and stage prerequisites. Inspect committed, staged, unstaged and untracked changes without opening excluded secret paths. Compare delivery changes with the complete planned file set. Preserve unrelated pre-existing changes; do not claim or revert another session's work.
2. Stop before touching a file outside the plan, including a caller, test, dependency file or generated output. Return to [plan-change](plan-change.md) with the required path, reason and affected criteria. Resume only after the revised plan covers it and any scope decision is settled. If an unplanned delivery change already exists, report it and replan; do not hide it by staging only a subset.
3. Resolve each planned change type against the map. When its named stack skill is available in the catalog, invoke that workflow with the planned files, criteria, relevant rules and decisions, then verify its returned diff. This handoff does not require a new agent context. If the skill is planned or absent, implement directly under the change-type rules and report the fallback. Use repository rules for unmatched paths and report the map gap.
4. Make the planned changes within the repository's layers. Apply its domain vocabulary, naming and cohesion rules through the linked standards; do not introduce an unrelated cleanup or duplicate those standards in the plan. Run declared generators for generated paths. Before writing interface code, confirm that the plan has the table of [reuse-components](reuse-components.md) and the measurement of its step 5, or run them now, and apply the [component reuse standard](../../../standards/frontend/component-reuse.md): use or extract what another screen or the design system already has, and create a component only with a recorded reason. Before writing a schema, migration, or query, confirm that the plan has the table of [check-database](check-database.md), or run its steps 1 to 6 now. Never weaken, skip or bypass a gate to make the change pass.
5. Check each implemented outcome against the plan. For a fix, run the previously failing test and confirm it passes. Send defects back to the relevant planned change; route new scope or file needs through step 2. Hand tests and documents to their class stages instead of claiming them complete without evidence.
6. Compare the final diff and untracked delivery files with the plan. Report each criterion's implementation path, stack handoff or fallback, remaining stage outputs and any unresolved defect. Do not call implementation complete while a planned implementation change is missing or an unplanned delivery file remains.

## Done when

Every planned implementation change exists, its diff follows the repository's rules, and no delivery file falls outside the plan.

## Output

Return the code diff and a concise mapping from planned changes to files, with stack-skill results, the component reuse table when interface code changed, the database table when stored data or a query changed, and the next stage. The change plan remains the scope record; do not create another status store or claim verification evidence owned by verify-change.

## Stop and ask

Return to plan-change for an unplanned file or a plan that no longer holds. Ask the owner only when the revision introduces an unresolved decision, changes scope, or needs authorization under the contract. Stop after two rounds without progress and report the evidence.

## Standards

- [Delivery stages and owner decisions](../delivery-pipeline.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- [Code semantics](../../engineering/code-semantics.md), within its documented scope; use the target repository's domain and layer rules.
- [Component reuse](../../../standards/frontend/component-reuse.md), when interface code changes.
- [Validation by change type](../../../standards/general/pull-requests.md#validation-by-change-type).
