# Start a task

## Role

Open an approved delivery on the correct base and capture the condition of the repository before any implementation edit.

## Use when

Starting a selected READY task, or resuming an authorized IN_PROGRESS task that still needs its baseline.

## Do not use when

The request is only a status query, the task has an open dependency, or a current baseline already covers the starting commit.

## Inputs

A task ID, repository path, assignment and authorization; the task's [readiness evidence](../references/definition-of-ready.md), roadmap status and ACTIVE block; the repository map and the applicable baseline gates.

## Steps

1. Read current task state with `scripts/delivery-state.mjs` and confirm the repository, canonical status and assignment against the roadmap. Check dependency completion and external start conditions independently of the stage hint. The owner's request to start a named PLANNED task [promotes it](../delivery-pipeline.md#owner-decisions) once its dependencies and readiness hold. Any other task that is not READY, except an authorized IN_PROGRESS resumption, must leave branches, worktrees, files and status untouched. Route readiness gaps to [refine-task](refine-task.md).
2. Confirm the delivery base from the map. If no map exists, verify the base and required checks from repository rules, CI and the remote default, or stop if the policy is unclear. Check the active change surfaces and existing task branches. Preserve other sessions' work and confirm shared-file coordination before starting.
3. For a new start, refresh the agreed remote base and create an isolated task-named worktree from that ref, placed as the [local workspace](../../../standards/general/playbook-integration.md#local-workspace) rule says. For a resumption, use the unambiguous existing branch and worktree. Record their head and starting working-tree state. If implementation edits are already present without a baseline, verify the clean starting commit in a separate temporary checkout; never turn results from a dirty worktree into a clean baseline.
4. Run the required gates at that baseline commit, with the repository's documented setup when applicable. In `.delivery/<task ID>/baseline.md`, write `Commit: <hash>` first, followed by the branch, worktree, base ref and each command with its result. Record missing prerequisites or failures honestly. Do not weaken or skip a gate, and do not proceed with a failing baseline without the owner's decision.
5. Once the task can start, use [update-roadmap](update-roadmap.md) on the playbook's shared main checkout to record IN_PROGRESS and its ACTIVE block. In the [fast track](../rules.md#fast-track), the task file exists only on its planning branch: read it there and record no status on main. In the playbook, do the work on that branch; in another repository, start the task branch as usual. Leave an already-correct block intact. Write no implementation here. Re-read state and report the next stage to Fradelli.

## Done when

There is an isolated branch from the verified base, the pre-change gates are recorded, and the roadmap agrees with the branch that will carry the work. A refusal before eligibility leaves the repository and roadmap untouched.

## Output

The baseline artifact, actual branch and worktree, gate outcomes and next action.

## Stop and ask

Assignment or start authorization is missing, readiness contradicts the roadmap, an existing branch cannot be identified safely, work overlaps another active task, or a required baseline gate fails. Return facts to refine instead of creating a branch for an ineligible task.

## Standards

- [Stages and baseline artifacts](../delivery-pipeline.md).
- [Shared roadmap rules](../rules.md) and [roadmap workflow](update-roadmap.md).
- [Pull request standard](../../../standards/general/pull-requests.md).
