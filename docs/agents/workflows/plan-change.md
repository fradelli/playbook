# Plan a change

## Role

Turn a verified baseline into a bounded change plan that connects every acceptance criterion to files and checks.

## Use when

A started delivery needs its change plan, or new evidence invalidates that plan.

## Do not use when

The task or its outcome is missing (`write-brief` or `plan-task`), readiness has a gap (`refine-task`), or the baseline is missing (`start-task`).

## Inputs

The baseline, selected task and its Inputs, repository map, and already loaded repository rules. Use the [change classes](../delivery-pipeline.md#change-classes), the map's matching change types, and the [code rules](../../engineering/code-semantics.md) within their stated scope.

## Steps

1. Confirm the task, branch and baseline. Read only the selected task's Inputs, the map, and rules and sections they reference for this change. Reuse loaded material. Inspect relevant paths to resolve facts; do not survey unrelated or completed tasks. Respect `neverRead` and the repository's secret exclusions before opening files. If no map exists, use the verified fallback recorded by Start; report the missing map without inventing policies or creating it outside the task.
2. Classify the change with the contract and record its ordered stages. Do not use `documentation` when executable behavior changes. For a fix, plan the failing test before implementation; for tooling, plan a planted error for each new check. Identify documentation and changelog owners when those stages apply.
3. Build a table with one row per acceptance criterion: the observable outcome, exact repository-relative files to add, edit or remove, the check or test, and its expected result. Include supporting tests, callers, documents and generated outputs in the planned file set. Name the generator instead of planning manual edits to generated files. If investigation cannot yet identify a required file or check, leave the plan incomplete and resolve that gap before implementation.
4. Match planned files to map change types and link their rule sections. Record a stack skill only when the catalog marks it available; otherwise plan implementation under those rules. When the change creates or alters interface code, run [reuse-components](reuse-components.md) before listing the files and put its evidence table in the plan; without the table the plan is incomplete. Before the files, the plan also lists the states of each changed screen and every text that is added or changed, with its value in each language of the application, or says that no text changes. When that code covers more than one route, a migration, or more than about 15 files, split it into slices that each leave the application working, one pull request each. Record the slices, their order, and what each one delivers in `change-plan.md`, and get the owner's approval before the first one. A slice that needs its own task goes to [plan-task](plan-task.md). Report unmatched paths as a map gap and use repository instructions. List every map gate with its class applicability and prerequisites; retain required gates from repository instructions. Surface human-review paths, dependencies, compatibility decisions and other [owner decisions](../delivery-pipeline.md#owner-decisions) before editing.
5. Compare the plan with the task's scope and current working-tree changes. Preserve unrelated work and record its ownership separately; do not silently add it to the plan. Resolve factual gaps directly. Return readiness gaps to refine-task and material choices to the owner. Updating the plan within authorized scope needs no new approval; changing scope does.
6. Write the plan only after each criterion has a file and a check and no decision is open. On replanning, describe the changed file set and checks, retain valid evidence, and identify which implementation or verification work must run again.

## Done when

Every acceptance criterion has planned files and an observable check, the class and required stages are explicit, and no unresolved decision prevents execution.

## Output

Write `.delivery/<task ID>/change-plan.md` with `Commit: <hash>` and `Class: <class>` first, following the [artifact contract](../delivery-pipeline.md#resuming-a-delivery). Include, when interface code changes, the screen states, the screen texts, and the component evidence table before the files. Then include the criterion table, complete file set, rule links, stack routing, gate applicability and prerequisites, exclusions, and resolved decisions. Report remaining gaps instead of presenting an incomplete plan as executable.

## Stop and ask

Ask only for unresolved owner decisions, changed scope, unavailable required evidence, or a criterion that cannot be met. A missing baseline returns to start-task. A factual gap is investigated before asking the owner.

## Standards

- [Delivery stages, classes, artifacts and owner decisions](../delivery-pipeline.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- [Code semantics](../../engineering/code-semantics.md), within its documented scope; use the target repository's domain and layer rules.
- [Validation by change type](../../../standards/general/pull-requests.md#validation-by-change-type).
