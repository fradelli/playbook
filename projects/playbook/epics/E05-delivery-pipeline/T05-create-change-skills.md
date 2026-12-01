---
id: PB-E05-T05
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T04]
---

# Create the skills that plan, implement, and verify a change

## Objective

Every acceptance criterion reaches code and evidence through one plan.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/engineering/code-semantics.md` — names, cohesion, and tests.
- `standards/README.md` — rules available for each stack.
- `standards/general/pull-requests.md` — section "Validation by change type".
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/plan-change.md`, with entry points in `.claude/skills/plan-change/SKILL.md` and `.agents/skills/plan-change/SKILL.md`.
- `docs/agents/workflows/implement-change.md`, with entry points in `.claude/skills/implement-change/SKILL.md` and `.agents/skills/implement-change/SKILL.md`.
- `docs/agents/workflows/verify-change.md`, with entry points in `.claude/skills/verify-change/SKILL.md` and `.agents/skills/verify-change/SKILL.md`.

## Subtasks

- [ ] `plan-change`: read only the task Inputs and the map, link each criterion to files and tests, classify the change, and stop on an open decision.
- [ ] `implement-change`: follow the plan inside the layers of the repository, with one responsibility per unit, names from the domain, and no change outside the plan.
- [ ] `implement-change`: hand the work to the stack skill of the change type when the map names one.
- [ ] `verify-change`: run the gates of the map, and give each criterion its evidence. A new check is proven with a planted error.
- [ ] State that a gate is never weakened or skipped to pass.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the three skills on one small change in the playbook and record the evidence in `Result`.

## Acceptance criteria

- [ ] A plan has no criterion without a file or a check.
- [ ] A file outside the plan stops `implement-change` until the plan changes.
- [ ] `verify-change` reports each gate as passed, failed, or not applicable with the reason.
- [ ] Each skill links to the code rules and copies none.

## Out of scope

- Skills for one stack: PB-E05-T11 and PB-E05-T13.

## Result

Not started.
