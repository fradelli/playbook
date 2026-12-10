# Update the roadmap

Read [the shared rules](../rules.md) first. Paths written as code below are relative to the playbook root.

## Role

Keep the roadmap files in agreement when a task is planned, changes status, or reaches a checkpoint, from either Claude or Codex.

## Use when

- A task starts, reaches a checkpoint, is blocked, resumes, or finishes.
- A task, an epic, a dependency, or a scope is planned or changed.
- The daily status commit is requested or required by the shared rules.

## Do not use when

- The work is to carry out a task. This skill changes only the roadmap files and the decision documents they reference.
- The text of a new task, or the gaps of a task, still have to be worked out, and the [catalog](../delivery-pipeline.md#skill-catalog) marks `plan-task` or `refine-task` as available. Use that skill, which returns here for the roadmap edit.

## Inputs

- The requested change, and the decisions and authorization already recorded in the conversation.
- The selected task, ACTIVE, and the relevant index and epic rows.
- The current branch, worktrees, and uncommitted diff.

## Steps

### 1. Establish the requested change

- Read the selected task, ACTIVE, and the relevant index and epic rows. Locate dependents with `rg` before changing dependencies or priorities.
- Inspect the current branch, worktrees, and uncommitted diff. Preserve work from other sessions.
- For planning, fetch origin and allocate IDs against the current roadmap; check again before merging. Use a separate worktree from origin/main.
- Distinguish canonical status from an agent's checkpoint. Do not mark a task started or complete merely because a prompt was copied or a plan was written.

### 2. Resolve decisions

- Apply the user's decisions and authorization already recorded in the conversation. Show the concrete scope of the change.
- Include transitive priority effects and newly eligible dependents when relevant. Do not start a task unless READY or IN_PROGRESS.
- Continue independent authorized work while a necessary answer is pending. Do not treat silence as approval.

### 3. Update the canonical files

| Change | Files and constraints |
| --- | --- |
| Start or checkpoint | Project README status and the task's ACTIVE block; record the real branch and next action |
| Block or resume | Canonical status and ACTIVE as required by the rules; record the actual reason and resolution action without inventing ownership |
| Finish | Project README status and cleared priority, ACTIVE, and only proven task checkboxes and Result evidence |
| Planning | Task frontmatter and scope, project index, epic Order, and referenced decision documents |

- Keep dependencies identical in frontmatter, project index, and epic Order.
- Serialize shared index and ACTIVE edits with other sessions. Re-read before writing and preserve their blocks and pending changes.
- Keep status edits on the shared main checkout, uncommitted until the daily status commit. Keep planning edits in their own worktree and PR.
- Write repository prose in English. Product prompt text follows its approved localization.

### 4. Verify

- Run `npm run roadmap:check` and `git diff --check`.
- Run `npm test` when scripts change, plus checks required by the changed application or package.
- Fix invalid data rather than weakening validation. Review the exact diff for unrelated work and public-repository content.
- Record actual evidence; distinguish static validation from host invocation or browser checks that have not run.

### 5. Deliver through the authorized route

- For status updates, leave changes uncommitted unless a daily status commit is requested or required by the shared rules.
- For a daily status commit, coordinate exclusive Git synchronization on main, pull with rebase/autostash, validate, stage only status changes, and use `status: YYYY-MM-DD` with task events in the body.
- For planning, stage only this change, use the task-prefixed commit format, and open a PR following the [pull request standard](../../../standards/general/pull-requests.md). Use existing user authorization. In the [fast track](../rules.md#fast-track), the same PR also carries the implementation when the task is in the playbook.
- After a playbook PR merges, sync the shared main checkout with `git pull --rebase --autostash` on `main`, one synchronization at a time, then remove the planning worktree and its local branch.
- Use the available authorized GitHub integration. If it lacks the required permission, use authenticated `gh` when available; do not copy credentials or infer authentication from a configured tool name.
- Merge only within authorized scope, after required checks pass. Do not silently include another session's status edits.

## Done when

- The checks of step 4 pass, and the diff holds only the requested change.
- The change is uncommitted on main, in the daily status commit, or in a planning PR, as step 5 requires.

## Output

The changed roadmap files, and a report with the delivered behavior or documentation, validation evidence, PR or commit, and any remaining decision. State whether changes are local, in a PR, or merged.

## Stop and ask

- Ask only about unresolved decisions that affect the change: owner-set priority, ambiguous scope, missing evidence, publication authorization, or overlapping edits that cannot be safely separated.
- Request approval only if the next action needs authorization not already provided. A skill invocation never grants additional filesystem, network, or publication permissions.

## Standards

- [Shared rules](../rules.md): states, priority, project index, ACTIVE, and agent coordination.
- [Writing standard](../../../standards/general/writing.md): tasks and epics.
- [Pull request standard](../../../standards/general/pull-requests.md): branch, commits, body, and merge.
