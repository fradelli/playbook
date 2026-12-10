---
id: PB-E05-T08
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T02, PB-E02-T09]
---

# Create the pull request review skill

## Objective

One skill reviews a pull request with the review standard and returns findings the author can act on.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `standards/general/pull-request-review.md` — method, finding format, and severities.
- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/repository-map.schema.json` — paths that need a human look.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/review-pull-request.md`, with entry points in `.claude/skills/review-pull-request/SKILL.md` and `.agents/skills/review-pull-request/SKILL.md`.

## Subtasks

- [x] Run the checks of the map first, and give the reviewer their results.
- [x] Review in a context without the author's reasoning, with three separate lenses: rules of the project, acceptance criteria of the task, and risk.
- [x] Include semantics, responsibilities, and layer direction in the lens of the project rules.
- [x] Review only the new commits when the pull request was reviewed before.
- [x] Return the findings to `implement-change`, and stop after two rounds without progress.
- [x] Post to GitHub only when the owner asks.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Review a branch with one planted error for each lens, and confirm that each one is found.
- Review the same branch again without changes; no new finding appears.

## Acceptance criteria

- [x] Each finding has a severity, a path, a line, and an action.
- [x] The report keeps the three lenses apart.
- [x] A repeated review lists earlier findings as open or resolved.
- [ ] No finding shows a secret value.

## Out of scope

- Merge decisions.

## Result

Delivered in [PR #103](https://github.com/fradelli/playbook/pull/103), squash-merged into main at `e7ead51` on 2026-12-10 from head `0914504`.

- `docs/agents/workflows/review-pull-request.md`, both entry points, and its catalog row in `docs/agents/delivery-pipeline.md`.
- Checks run before the diff is read; rules, criteria, and risk stay separate lenses; each finding has severity, lens, path, line, effect, action, and state; earlier finding IDs stay open or resolved.
- A synthetic branch with one planted issue per lens produced one finding in each lens. A repeated review at the same head produced no new finding.
- `roadmap:check`, `skill:check`, `npm test`, and `git diff --check` passed; Roadmap check CI passed on `e7ead51`.
- Open point: "No finding shows a secret value" rests on workflow step 5 (name a secret only by key, path, and line). No review ran on a planted secret, so the criterion stays unchecked until that run is recorded.
