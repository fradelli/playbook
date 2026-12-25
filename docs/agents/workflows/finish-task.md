# Finish a task

## Role

Close a merged delivery with verified results and leave a usable checkpoint for any remaining cleanup.

## Use when

The owner requests closure, or Fradelli reaches Finish with a confirmed merged delivery.

## Do not use when

A pull request is only approved, closed without merge, still open, or unavailable. Use the current delivery stage. If the task is already DONE, report it and handle only a known residual checkpoint.

## Inputs

The task, project index and ACTIVE block; the matching pull request and merge evidence for its repository and base; current verification evidence by acceptance criterion; the actual task worktree.

## Steps

1. Match the delivery pull request to the task, its scoped delivery branch, repository and intended base. Inspect what landed: a planning or refinement pull request can carry the same task ID without delivering its acceptance criteria. Confirm that the implementation was merged using GitHub or equivalent reliable merge evidence. A local commit, a clean merge status or an approved review is insufficient. For split delivery, confirm every required part landed. If the merge is unconfirmed, do not edit status, checkboxes or ACTIVE.
2. Match verification evidence to what landed and check each criterion, considering the merge result and any changed code. Check only proven items. If an acceptance criterion or required gate is still open, leave the task open with the missing evidence and resolution. Distinguish an optional unproven check from a required one.
3. Use [update-roadmap](update-roadmap.md) in the playbook's shared main checkout. First sync it with `git pull --rebase --autostash` on `main`, one synchronization at a time, so the merged task and planning are present. Preserve unrelated edits. Fill the task's Result with the pull request, merged revision and evidence; clear its priority when marking DONE and remove only its ACTIVE block. Update the epic and newly eligible work as the roadmap rules require, using the owner's existing authorization for any promotion. Validate and leave status changes for the applicable status-commit workflow; the closing record needs no pull request and no question to the owner.
4. Resolve the recorded delivery branch and its worktree. If several branches share the task ID, do not choose by ID alone. Verify the intended worktree is clean and contains no unpreserved work. After closeout is recorded, remove only that worktree using Git without forcing removal. Preserve unmerged commits, unrelated processes and files, and any local artifact needed to finish or explain the delivery. If safe removal is blocked, report it as a residual action rather than deleting anything broadly. Then remove the temporary files of the task that the [local workspace](../../../standards/general/playbook-integration.md#local-files) places in `_local/<ID>/` of its project folder, and any other file that the task record shows the task wrote outside a repository. Keep a file needed to finish or explain the delivery, and report it.
5. Re-read the task state. Report the merged result, validated local status, newly eligible work and any remaining owner decision. Route to [review-delivery](review-delivery.md) only for recorded friction or a requested retrospective.

## Done when

The merged task is marked DONE with checked evidence, the roadmap validates, and the worktree and the temporary files of the task are gone or a specific cleanup blocker is recorded. Unconfirmed deliveries keep their existing state.

## Output

A closeout with merge proof, criterion evidence, roadmap changes, validation results and cleanup status.

## Stop and ask

Merge proof is missing or contradictory, required evidence does not cover what landed, shared status changes cannot be serialized, or cleanup would discard work. Do not merge a pull request or publish a status commit as a side effect of Finish.

## Standards

- [Finish stage and owner decisions](../delivery-pipeline.md).
- [Shared roadmap rules](../rules.md) and [roadmap workflow](update-roadmap.md).
- [Status changes across repositories](../../../standards/general/playbook-integration.md#status-changes-from-another-repository).
