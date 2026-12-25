# Delivery pipeline pilot

Records what the first real delivery showed about the [delivery pipeline contract](../agents/delivery-pipeline.md), and what changed because of it.

- **Date:** 2026-12-25
- **Task:** PB-E05-T10
- **Pilot:** KZ-E12-T22, [Kaizen PR #145](https://github.com/fradelli/nextjs-kaizen-app/pull/145), class `tooling`

## Stages

| Stage | What happened | Matches the contract |
| --- | --- | --- |
| Brief | Not needed: the task existed | Yes |
| Plan the task | Not needed: the task existed since 2026-12-01 | Yes |
| Refine the task | Ran late. The imports of the code were measured only after the owner asked to start, and they contradicted the task | No: finding 1 |
| Start | Worktree and green baseline before any edit. The task was still `PLANNED` when the branch was created | No: finding 2 |
| Plan the change | One row per criterion. Listed the only known violation before the code changed | Yes |
| Implement | One script. Ran again after each review | Yes |
| Test | 21 new tests, then 42, then 50 (53 with the 3 earlier ones). The first set left five rules without a test | No: finding 3 |
| Document | The architecture table and the text about the check | Yes |
| Record | One changelog entry | Yes |
| Verify | Every gate passed on a commit that still had two blocking defects. The planted errors covered the four cases of the task, not each rule | Yes, but finding 3 |
| Propose | Ran after Review. All seven CI checks passed on the first run | No: finding 4 |
| Review | Two rounds in an independent context. The author wrote the report line for the last commit, which the reviewer had not read | No: findings 4 and 5 |
| Finish | The record went through a pull request instead of the main checkout, and the worktree was not removed | No: findings 7 and 8 |

## Numbers

- **Owner interruptions after the start:** 3. The rule for `ui` importing `domain`, the authorization to open and merge the two pull requests, and the authorization for the closing pull request. The task `Result` says 2, because it was written before the last one.
- **Review rounds:** 2. The first found 2 blockers, 2 majors, and 5 minors. The second approved with 2 minors.
- **Defects that Verify did not see and Review did:** two cases that the previous validator rejected and the new one accepted.

## Findings

| # | Finding | Decision | Where |
| --- | --- | --- | --- |
| 1 | Refinement did not measure the existing code against the new rule, so the task contradicted 64 imports | Fix now | [refine-task](../agents/workflows/refine-task.md), [definition of ready](../agents/references/definition-of-ready.md) |
| 2 | The contract did not say that a request to start a `PLANNED` task promotes it | Fix now | [Owner decisions](../agents/delivery-pipeline.md#owner-decisions), [start-task](../agents/workflows/start-task.md) |
| 3 | A check with many rules was proven with a few planted errors, and the new check was not compared with the one it replaced | Fix now | [write-tests](../agents/workflows/write-tests.md) |
| 4 | The contract put Review after the pull request, and the owner asked for it before | Fix now: the owner chose Review before Propose on 2026-12-25 | [Stages](../agents/delivery-pipeline.md#stages), `scripts/delivery-state.mjs` |
| 5 | The author could move the findings report to a commit that nobody reviewed, and an amended commit forced a full review again | Fix now | [review-pull-request](../agents/workflows/review-pull-request.md), [Resuming a delivery](../agents/delivery-pipeline.md#resuming-a-delivery) |
| 6 | `delivery-state.mjs` read the status from the worktree it ran in, where a started task was still `PLANNED` | Fix now: it reads the main checkout | `scripts/delivery-state.mjs` |
| 7 | The closing record used a pull request and one more question to the owner. The rules already keep it in the main checkout | Fix now: `finish-task` says so where it is needed | [finish-task](../agents/workflows/finish-task.md) |
| 8 | The worktree of the pilot stayed after the closing record | Keep: `finish-task` already requires its removal. PB-E05-T10 removes it | [finish-task](../agents/workflows/finish-task.md) |
| 9 | The Kaizen map has no `structure:check` or `lint` gate for `tooling`, so a change to the validator itself did not have to run it | New task in Kaizen, proposed to the owner | `fradelli/nextjs-kaizen-app: docs/agents/repository-map.json` |
| 10 | The native `fradelli` agent was not registered in the session, which started outside a repository. A generic agent read its definition | Keep: the workflow already defines this fallback | [fradelli](../agents/workflows/fradelli.md) |
| 11 | The session read every stage workflow before it started | Keep: the workflow already says to read only the current one | [fradelli](../agents/workflows/fradelli.md) |

No stage was removed: each one that ran produced a file, a check, or a correction that is in the final change.

## Limits

- One `tooling` delivery does not test Brief, Plan the task, or the `feature`, `fix`, and `refactor` classes.
- The new order of Review and Propose runs for the first time in PB-E05-T10 itself.
