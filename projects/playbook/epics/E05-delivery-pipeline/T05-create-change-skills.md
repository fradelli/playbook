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

- [x] `plan-change`: read only the task Inputs and the map, link each criterion to files and tests, classify the change, and stop on an open decision.
- [x] `implement-change`: follow the plan inside the layers of the repository, with one responsibility per unit, names from the domain, and no change outside the plan.
- [x] `implement-change`: hand the work to the stack skill of the change type when the map names one.
- [x] `verify-change`: run the gates of the map, and give each criterion its evidence. A new check is proven with a planted error.
- [x] State that a gate is never weakened or skipped to pass.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the three skills on one small change in the playbook and record the evidence in `Result`.

## Acceptance criteria

- [x] A plan has no criterion without a file or a check.
- [x] A file outside the plan stops `implement-change` until the plan changes.
- [x] `verify-change` reports each gate as passed, failed, or not applicable with the reason.
- [x] Each skill links to the code rules and copies none.

## Out of scope

- Skills for one stack: PB-E05-T11 and PB-E05-T13.

## Result

- [PR #93](https://github.com/fradelli/playbook/pull/93) merged on 2026-12-04 as `1ae5a28`; its tree matches the reviewed `a0f1444`.
- Delivered three workflows, six host entry points, and their available catalog entries; each workflow links to scoped code rules.
- Plans require exact files and checks per criterion; implementation replans before an unplanned file; verification records gate and criterion evidence for the current commit.
- Directly ran all three workflows on a disposable title-check change in the playbook: valid title passed, planted empty title failed, and restoration passed; an unplanned production-script candidate was refused without editing it.
- `npm test` passed 177 tests; `roadmap:check` passed 283 tasks; `skill:check` passed 13 skills; `git diff --check` passed.
- [CI run 47333994521](https://github.com/fradelli/playbook/actions/runs/47333994521) passed Roadmap check and Viewer build; independent review reported no findings.
- Tests required execution outside the sandbox because its local SSE restrictions cancelled viewer tests; the unchanged command passed. Host discovery was not tested.
