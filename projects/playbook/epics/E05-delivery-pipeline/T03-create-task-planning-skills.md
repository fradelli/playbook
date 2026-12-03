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

- 2026-12-03, owner: implement the selected public skill adaptations, use semantic names and groups, and optimize Fradelli routing for Codex and Claude. Public sources may be copied with attribution; private references remain structural only.
- 2026-12-03, implementation plan: retain verb-object names and flat discovery folders; group skills in the catalog. Add conditional decision/rule helpers and delivery feedback, remove Codex's dispatch-only skill, and retain the minimal Claude command adapter. Preserve the existing P2 priority.

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/workflows/update-roadmap.md` — planning changes that both skills reuse.
- `standards/general/writing.md` — section "Tasks".
- `templates/TASK-TEMPLATE.md` — sections.
- `scripts/roadmap-check.mjs` — what is already checked by script.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

- `docs/decisions/fradelli-skill-routing.md` — approved request, implementation plan, ownership, and limits.
- `docs/agents/references/skill-sources.md` — pinned public sources and adaptation mapping.
- `.codex/agents/fradelli.toml` and `.claude/agents/fradelli.md` — agent entry points.
- `scripts/skill-check.mjs` and `scripts/skill-check.test.mjs` — structural checks and regression tests.

## Deliverables

- `docs/agents/workflows/write-brief.md`, with entry points in `.claude/skills/write-brief/SKILL.md` and `.agents/skills/write-brief/SKILL.md`.
- `docs/agents/workflows/plan-task.md`, with entry points in `.claude/skills/plan-task/SKILL.md` and `.agents/skills/plan-task/SKILL.md`.
- `docs/agents/workflows/refine-task.md`, with entry points in `.claude/skills/refine-task/SKILL.md` and `.agents/skills/refine-task/SKILL.md`.
- A shared definition of ready in `docs/agents/references/definition-of-ready.md`.
- `clarify-decisions`, `define-rules`, and `review-delivery` workflows under `docs/agents/workflows/`, with matching Claude and Codex skill entry points.
- Direct native Fradelli routing, a minimal Claude command adapter, and no redundant Codex routing skill.
- Skill-family navigation, public-source attribution and license, and structural tests for native agent definitions and command routing.

## Subtasks

- [x] `write-brief`: write the problem, the outcome, the projects, the scope, what stays out, and the open decisions, and refine them with the owner until the owner approves the brief.
- [x] `plan-task`: search for a task that already covers the idea, split by repository and outcome, propose the priority, and write the task.
- [x] Write the definition of ready: one outcome, inputs that exist, verifiable criteria, no open decision, dependencies, files shared with tasks in progress, and offline behavior when the task adds a screen or a write.
- [x] `refine-task`: verify each item in the code, not only in the task text, and classify each gap as fact to find, decision for the owner, or missing dependency.
- [x] Ask the owner only the decisions, grouped and with a proposal.
- [x] Adapt the public interview, domain-modeling, specification, task-slicing, and retrospective references to the Fradelli rules, with attribution.
- [x] Validate agent routing and conditional helper selection without importing every stage into the starting context.
- [x] Deliver through the planning route of `update-roadmap`.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run `refine-task` on one `PLANNED` task and record the gaps found in `Result`.
- Run `plan-task` with an idea that an open task already covers; it points to that task and creates none.
- Run `write-brief` with a one-line idea; it asks only open decisions and keeps the brief unapproved until the owner answers. Test the approval handoff separately.
- Plant malformed agent files and broken command routing; `skill:check` rejects them.
- Record instruction-size comparisons as a proxy, and distinguish behavioral probes from native host-discovery tests.

## Acceptance criteria

- [x] `refine-task` reports each gap with its class and the file or decision that closes it.
- [x] `plan-task` creates no task when an open one covers the idea.
- [x] `plan-task` starts only from a brief that the owner approved.
- [x] No skill sets a priority or `READY` without the owner.
- [x] Native agent definitions and semantic stage/helper skills are checked separately; the Claude command delegates, Codex has no dispatch-only skill, and helper workflows load only when their trigger applies.

## Out of scope

- Changing application code.

## Result

Done. PR #83 merged on 2026-12-03 (`4454332`); CI passed, and `npm test` (165 tests), `npm run roadmap:check` (279 tasks), `npm run skill:check` (7 skills plus native agent and adapter checks), and `git diff --check` passed.

- `write-brief`, `plan-task`, `refine-task`, `clarify-decisions`, `define-rules`, and `review-delivery` each have one workflow in `docs/agents/workflows/` and Claude and Codex entry points; the definition of ready is `docs/agents/references/definition-of-ready.md`; routing decisions are in `docs/decisions/fradelli-skill-routing.md`.
- `scripts/skill-check.test.mjs` has regression cases for malformed configuration, missing definitions, broken command routing, redundant dispatch, and legacy migration.
- Behavioral probes: `refine-task` on PB-E05-T06 found the open PB-E05-T05 dependency, missing target standard files, an incomplete validation scenario, and shared contract coordination, each classed as fact, decision, or dependency, and kept PLANNED and P2; `plan-task` resolved an approved viewer brief to PB-E03-T08 without creating a task; `write-brief` kept an ambiguous one-line idea unapproved, and an already approved brief was not approved again or promoted.
- Instruction word counts dropped; no token or cache saving is claimed. The Claude smoke test does not prove context isolation.
