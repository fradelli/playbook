---
id: PB-E05-T03
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T02]
---

# Create the skills that write a brief, plan a task, and refine it

## Objective

An agent turns an idea into an approved brief, the brief into a task, and closes the gaps of a task before anyone starts it.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).
- 2026-12-02, owner: a delivery can start from a brief, before Plan the task. PB-E05-T09 adds the Brief stage to the contract.

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/workflows/update-roadmap.md` — planning changes that both skills reuse.
- `standards/general/writing.md` — section "Tasks".
- `templates/TASK-TEMPLATE.md` — sections.
- `scripts/roadmap-check.mjs` — what is already checked by script.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/write-brief.md`, with entry points in `.claude/skills/write-brief/SKILL.md` and `.agents/skills/write-brief/SKILL.md`.
- `docs/agents/workflows/plan-task.md`, with entry points in `.claude/skills/plan-task/SKILL.md` and `.agents/skills/plan-task/SKILL.md`.
- `docs/agents/workflows/refine-task.md`, with entry points in `.claude/skills/refine-task/SKILL.md` and `.agents/skills/refine-task/SKILL.md`.
- A definition of ready in `docs/agents/workflows/refine-task.md`, used by both skills.

## Subtasks

- [ ] `write-brief`: write the problem, the outcome, the projects, the scope, what stays out, and the open decisions, and refine them with the owner until the owner approves the brief.
- [ ] `plan-task`: search for a task that already covers the idea, split by repository and outcome, propose the priority, and write the task.
- [ ] Write the definition of ready: one outcome, inputs that exist, verifiable criteria, no open decision, dependencies, files shared with tasks in progress, and offline behavior when the task adds a screen or a write.
- [ ] `refine-task`: verify each item in the code, not only in the task text, and classify each gap as fact to find, decision for the owner, or missing dependency.
- [ ] Ask the owner only the decisions, grouped and with a proposal.
- [ ] Deliver through the planning route of `update-roadmap`.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run `refine-task` on one `PLANNED` task and record the gaps found in `Result`.
- Run `plan-task` with an idea that an open task already covers; it points to that task and creates none.
- Run `write-brief` with a one-line idea; it asks only the open decisions and ends with a brief that `plan-task` accepts.

## Acceptance criteria

- [ ] `refine-task` reports each gap with its class and the file or decision that closes it.
- [ ] `plan-task` creates no task when an open one covers the idea.
- [ ] `plan-task` starts only from a brief that the owner approved.
- [ ] No skill sets a priority or `READY` without the owner.

## Out of scope

- Changing application code.

## Result

Not started.
