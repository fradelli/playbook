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

- [ ] Run the checks of the map first, and give the reviewer their results.
- [ ] Review in a context without the author's reasoning, with three separate lenses: rules of the project, acceptance criteria of the task, and risk.
- [ ] Include semantics, responsibilities, and layer direction in the lens of the project rules.
- [ ] Review only the new commits when the pull request was reviewed before.
- [ ] Return the findings to `implement-change`, and stop after two rounds without progress.
- [ ] Post to GitHub only when the owner asks.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Review a branch with one planted error for each lens, and confirm that each one is found.
- Review the same branch again without changes; no new finding appears.

## Acceptance criteria

- [ ] Each finding has a severity, a path, a line, and an action.
- [ ] The report keeps the three lenses apart.
- [ ] A repeated review lists earlier findings as open or resolved.
- [ ] No finding shows a secret value.

## Out of scope

- Merge decisions.

## Result

Not started.
