---
id: PB-E00-T07
epic: PB-E00
project: playbook
repository: fradelli/playbook
depends_on: [PB-E00-T06]
---

# Batch status changes into a daily commit

## Objective

Let status and `ACTIVE.md` changes build up in the local playbook during the day and reach `main` in one commit at the end of the day, instead of one commit per start or finish.

## Context

- The maintainer starts every task from a session in the local playbook and follows the roadmap there.
- `CLAUDE.md` asks for one small commit on `main` per status change, titled with the task ID.
- Status changes that stay uncommitted are visible only on the maintainer's machine, and they move with the working tree when a session switches branches to open a planning pull request.

## Inputs

- `CLAUDE.md` — sections "Changing this repository", "Starting or finishing a task", and "Validation".
- `standards/general/playbook-integration.md` — section "Status changes from another repository".

## Deliverables

- Rule in `CLAUDE.md` for local status changes and the daily status commit, including its title and body.
- Matching rule in the integration standard for sessions that change status from another repository.

## Subtasks

- [x] Define the daily commit title (for example `status: 2026-11-24`) and a body that lists each task that changed status.
- [x] Define how a planning pull request is opened while status changes are uncommitted, so that they do not enter the pull request.
- [x] Update `CLAUDE.md` and the integration standard.

## Validation

- `npm run roadmap:check` and `npm test` pass.
- The rules in `CLAUDE.md` and the integration standard agree with each other.

## Acceptance criteria

- [x] `CLAUDE.md` allows status and `ACTIVE.md` changes to stay local until a daily commit on `main`.
- [x] The daily commit runs `npm run roadmap:check` first and lists the tasks that changed status.
- [x] Planning changes still go through a pull request, and the rules say how uncommitted status changes stay out of it.

## Decisions

- The local checkout stays on `main`, and a planning branch is built in a separate worktree from `origin/main`. Uncommitted status changes never reach a planning pull request.
- The `/update-roadmap` skill and the pull request standard changed too, because they still asked for one commit per status change.
- A status commit may still be made before the end of the day when another machine, a cloud session, or a pull request needs it.

## Risks

- Status that is not committed by the end of the day exists only on the maintainer's machine; GitHub and cloud sessions see the previous state.

## Result

- `CLAUDE.md` has the "Daily status commit" section: subject `status: <YYYY-MM-DD>`, one body line per task event, and `npm run roadmap:check` before the commit.
- `standards/general/playbook-integration.md` leaves status changes from another repository uncommitted and builds planning branches in a worktree.
- `.claude/skills/update-roadmap/SKILL.md` and `standards/general/pull-requests.md` follow the same rule.
- `npm run roadmap:check` and `npm test` pass on branch `claude/PB-E00-T07-batch-daily-status-commits`.
