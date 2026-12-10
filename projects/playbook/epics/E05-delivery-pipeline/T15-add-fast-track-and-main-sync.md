---
id: PB-E05-T15
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add the fast track and sync main after a merge

## Objective

Let the owner plan and implement urgent work in one session and one round of pull requests, and keep the shared main checkout current after every playbook merge.

## Context

- New work waits for its planning pull request to merge before its delivery can start, even when the owner wants it done at once.
- The rules ask to remove a planning worktree after the merge but never to update the shared main checkout. That checkout stays behind `origin/main` until the daily status commit pulls, so the next task reads an old roadmap.
- `standards/general/playbook-integration.md` already pulls before a status edit made from another repository; the playbook's own rules do not.

## Inputs

- `docs/agents/rules.md`: sections "Changing this repository" and "Starting or finishing a task".
- `docs/agents/delivery-pipeline.md`: section "Owner decisions".
- `docs/agents/workflows/fradelli.md`: step 1.
- `docs/agents/workflows/plan-task.md`: step 5.
- `docs/agents/workflows/start-task.md`: step 5.
- `docs/agents/workflows/finish-task.md`: step 3.
- `docs/agents/workflows/update-roadmap.md`: step 5.
- `standards/general/playbook-integration.md`: section "Status changes from another repository".

## Deliverables

- A "Fast track" section in `docs/agents/rules.md`, and the main checkout sync in its "Changing this repository" section.
- The owner question in `docs/agents/delivery-pipeline.md` and `docs/agents/workflows/fradelli.md`.
- The fast track exceptions in `plan-task`, `start-task`, and the sync in `finish-task` and `update-roadmap`.
- The fast track route for project repositories in `standards/general/playbook-integration.md`.

## Subtasks

- [x] Write the fast track rule: the owner question, the READY entry with P1, one pull request in the playbook, paired pull requests elsewhere, and closure after the merge.
- [x] Add the main checkout sync after a playbook merge to the rules and to `update-roadmap` and `finish-task`.
- [x] Make Fradelli ask the question before planning new work, and list it in the owner decisions.
- [x] Add the fast track exceptions to `plan-task` and `start-task`, and the project route to the integration standard.
- [x] Deliver this task through the fast track itself.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Reading the changed files, the rules, workflows, and integration standard describe the same fast track and the same sync.

## Acceptance criteria

- [x] Before planning work that no task covers, Fradelli asks the owner whether to plan and implement now or only create the task.
- [x] The rules say how a fast track task enters the roadmap, which pull requests carry it in the playbook and in another repository, and how it is closed after the merge.
- [x] After a playbook pull request merges, the rules, `update-roadmap`, and `finish-task` sync the shared main checkout before the worktree is removed or status is edited.
- [x] This task was planned and implemented in one pull request.

## Decisions

- The owner chose on 2026-12-10 to plan and implement this task at once, and asked for the fast track to become a rule for every repository, known to Fradelli.
- A fast track task enters as `READY` with `P1`, because its work has already started, and gets no `IN_PROGRESS` status or `ACTIVE.md` block: its file exists only on the branch until the merge, and the main checkout check would fail on a missing link.
- The task lives in `PB-E05` because both rules change how a delivery flows. `PB-E05-T14` is taken by an open branch.

## Result

Planned and implemented together in [playbook PR #106](https://github.com/fradelli/playbook/pull/106), the first delivery through the fast track. Squash-merged into `main` at `e1db372` on 2026-12-10, from head `427f963`.

- `docs/agents/rules.md` has the "Fast track" section and the main checkout sync in "Changing this repository". `docs/agents/delivery-pipeline.md` lists the owner question in "Owner decisions", and `fradelli.md` step 1 asks it.
- `plan-task` and `start-task` carry the fast track exceptions. `update-roadmap` step 5 and `finish-task` step 3 sync the main checkout after a playbook merge, and the integration standard covers project repositories.
- `npm run roadmap:check` (291 tasks), `npm run skill:check` (14 skills), `npm test` (181 passed), and `git diff --check` passed on the branch.
- The new sync was applied to close this task: `git pull --rebase --autostash` on the shared main checkout brought `e1db372` in, keeping the uncommitted status changes.
