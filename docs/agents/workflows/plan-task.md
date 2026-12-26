# Plan a task

## Role

Convert an approved brief into nonduplicated roadmap tasks with explicit dependencies.

## Use when

A brief is approved and ready to become one task, several tasks, or an epic.

## Do not use when

The brief is unapproved: use `write-brief`. An existing task covers the outcome: point to it and use `refine-task` if it has gaps.

## Inputs

The brief and its approval, the target project index, relevant task titles, [task template](../../../templates/TASK-TEMPLATE.md), and [definition of ready](../references/definition-of-ready.md).

## Steps

1. Verify the approval and search the roadmap by outcome and domain concepts, not only exact words. Read likely matches. If an open task covers the outcome, report its ID and any scope delta instead of creating a duplicate.
2. Split distinct repositories into separate tasks. Within one repository, prefer small end-to-end outcomes that can be verified independently. For a broad mechanical migration that cannot remain valid in vertical slices, propose expand, migrate, and contract tasks with explicit integration checks.
3. State each task's outcome, dependencies, proposed priority, and acceptance criteria. Keep dependencies that genuinely block the task; dependency-free does not mean READY without the owner's decision and the readiness check. Reuse agreed decomposition and priorities, asking only about missing choices.
4. Draft every task using the template and writing standard. Inputs name exact paths and relevant sections; validate their existence or distinguish a new deliverable from an existing input. Every criterion names a way to prove it. Check shared-file conflicts with active work. Run `review-wording` on the complete draft; its findings are warnings and do not stop the task.
5. Apply the definition of ready through `refine-task`. Use `update-roadmap` for task files, matching dependency tables, and the planning PR. Preserve the owner's priority and status choices; do not mark a task READY or start it merely because its file was created. In the [fast track](../rules.md#fast-track), the owner's choice makes the task READY with P1 unless the owner names another level, and delivery continues without waiting for the planning pull request to merge.

## Done when

The approved scope has tasks with no duplicate outcome, explicit dependencies, verifiable criteria, and a passing roadmap check; any remaining readiness decision is recorded without promoting status.

## Output

Task IDs and paths, dependency and priority decisions, validation evidence, and the next stage. If a duplicate exists, return the existing task and create none.

## Stop and ask

A missing brief approval, a new priority, promotion to READY, or a scope/dependency choice not covered by the owner's existing decisions.

## Standards

- [Roadmap workflow](update-roadmap.md).
- [Writing standard](../../../standards/general/writing.md).
- [Definition of ready](../references/definition-of-ready.md).
- [Sources and license](../references/skill-sources.md).
