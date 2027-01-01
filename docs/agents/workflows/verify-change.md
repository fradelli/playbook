# Verify a change

## Role

Collect current-commit evidence for every required gate and acceptance criterion.

## Use when

The class stages have produced their outputs, or a new commit invalidates earlier verification.

## Do not use when

The plan is incomplete (`plan-change`), planned changes are missing (the responsible class stage), or the request is a pull request review (`review-pull-request`).

## Inputs

The executed change plan, task, baseline, current diff and commit, repository map and applicable rules. Reuse the [code rules](../../engineering/code-semantics.md) within their scope. Receive test, documentation and record outputs when the change class requires them.

## Steps

1. Confirm the branch, head commit and plan. Compare the complete diff against the base, plus staged, unstaged and untracked delivery files, with the planned file set. Check that the class's earlier outputs exist, including written reasons where the contract permits no output. Return missing or unplanned work to its stage before claiming verification complete.
2. Verify the committed tree. Do not label checks on uncommitted delivery edits as evidence for HEAD. Commit the authorized delivery through repository rules first, or record the results as provisional and rerun after the delivery commit. Preserve unrelated work and use an isolated clean checkout when it would affect the checks. Evidence for an earlier commit is stale.
3. Enumerate every gate in the map and every additional required repository gate. Use Start's verified fallback when the map is absent. For each, record the command, applicability, prerequisites, result and evidence. Run applicable gates unchanged. Never weaken, skip, bypass or alter options to make a gate pass. Mark `not applicable` only when the change class or an explicit rule excludes it, with that reason. A missing service, permission, dependency or CI result is `failed` with a not-run explanation and remains unresolved; it is not an exemption. Use CI evidence only for the same commit.
4. Fill a second table for every acceptance criterion: planned files, check performed, observed result, evidence location and verdict. Passing commands alone do not prove a semantic criterion; inspect behavior or documents where the plan calls for it. Link the code and layer rules instead of copying them into evidence. Record manual checks honestly, including anything that still needs the owner. When interface code changed, run steps 6 to 8 of [reuse-components](reuse-components.md) and put their tables in the evidence; a missing table is a `failed` item. When the change touches a database, run steps 7 and 8 of [check-database](check-database.md) under the same condition.
5. For each new automated check, plant an error that represents the failure it must detect in a disposable fixture or isolated checkout. Record the expected rejection and actual failing result, remove the error, and show the clean check passing. Do not plant errors in shared work or commit them. If no check is added, record why this proof does not apply. A newly added behavior test must also have the failure proof required by its Test stage.
6. Compare failures with the baseline without dismissing them. Return implementation defects to [implement-change](implement-change.md), scope gaps to [plan-change](plan-change.md), and missing class outputs to their stage. Any repair changes the commit and invalidates its evidence; rerun the required gates for the new head. Stop after two rounds without progress and report what prevents completion.

## Done when

Each applicable gate passes and each criterion has supporting evidence for the current commit, every exclusion has an explicit reason, and no required proof or prerequisite remains unresolved.

## Output

Write `.delivery/<task ID>/evidence.md` beginning with `Commit: <hash>`, following the [artifact contract](../delivery-pipeline.md#resuming-a-delivery). Include the gate table (`passed`, `failed`, or `not applicable`, with a reason), criterion table, planted-error proof or reason it does not apply, and unresolved items. Report whether Review can start. Do not treat the file's existence as a passing verdict.

## Stop and ask

Ask when a required prerequisite is inaccessible, a criterion cannot be met, an owner decision is unresolved, or two rounds produce no progress. Report failed gates without weakening them. An authorized baseline failure remains visible and requires its agreed resolution; it is never a passing result.

## Standards

- [Delivery stages, artifacts and owner decisions](../delivery-pipeline.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- [Code semantics](../../engineering/code-semantics.md), within its documented scope; use the target repository's domain and layer rules.
- [Validation by change type](../../../standards/general/pull-requests.md#validation-by-change-type).
