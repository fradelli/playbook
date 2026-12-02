---
id: PB-E05-T01
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Define the delivery pipeline contract

## Objective

One approved contract says which skill runs at each stage of a task, what it receives, what it delivers, and when it stops.

## Context

- The playbook has one skill, `update-roadmap`: a shared workflow with one entry point per agent.
- Each repository documents its own commands, base branch, and rules in a different place.
- A skill in the playbook is not discovered by a session that runs in another repository.

## Decisions

- 2026-12-01, owner: the pipeline covers planning a task, closing its gaps, and delivering it. Each skill has one role.
- 2026-12-01, owner: every skill follows the project standards: semantics, clean code, organization, separation of responsibilities, and gates.
- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/workflows/update-roadmap.md` and its two entry points — existing pattern.
- `docs/agents/rules.md` — sections "States", "Changing this repository", and "Agent coordination".
- `standards/general/playbook-integration.md` — section "Codex and shared workflows".
- `docs/decisions/roadmap-visual-map.md` — section "6. Prompt handoff", whose intents start the stages.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/decisions/delivery-pipeline.md` with the decisions and the rejected options, approved by the owner.
- `docs/agents/delivery-pipeline.md` with the stage table, the skill catalog, the skill template, and the repository map format.
- `docs/agents/repository-map.schema.json` for `docs/agents/repository-map.json`, the map each repository keeps.

## Subtasks

- [x] Write the stage table: trigger, input, output, done condition, and failure path of each stage.
- [x] Decide which stages a documentation-only task skips.
- [x] Mark each skill in the catalog as planned or available. Each task that delivers a skill marks it as available.
- [x] Write the skill template: one role, when to use it, when not to, inputs, steps, done condition, output, and links to the standards. A skill links to a rule and never copies it.
- [x] Define the repository map: base branch, commands by gate, change types with their rule documents and skill, changelog tool, and paths that need a human look.
- [x] Decide how a session in another repository reaches the skills. Proposal: short entry points in each repository that point to the playbook clone.
- [x] Decide how a delivery resumes. Proposal: read Git, the pull request, and `ACTIVE.md`, with no second status file.
- [x] State the owner decisions: open decisions in a plan, priority, and merge.

## Validation

- Walk KZ-E12-T22 and DS-E00-T12 through the stage table on paper; every stage has an input that an earlier stage produced.
- `npm run roadmap:check` and `git diff --check` pass.

## Acceptance criteria

- [x] The owner approved `docs/decisions/delivery-pipeline.md`.
- [x] Every stage has one skill, one input, one output, and a done condition that can be answered with yes or no.
- [x] No two skills in the catalog own the same output.
- [x] `docs/agents/repository-map.schema.json` accepts a map for a frontend, a package, and an API.
- [x] The contract states how a session in another repository reaches the skills.

## Out of scope

- Writing the skills.
- Running agents from the roadmap viewer.

## Result

Done on 2026-12-01 in PR #72 (`6c2210b`), with CI green. The owner approved the five decisions of `docs/decisions/delivery-pipeline.md` on 2026-12-01.

- `docs/agents/delivery-pipeline.md` has 12 stages, 5 change classes, and 21 skills. A one-off script found no repeated stage skill, stage output, or owned output, and no stage skill outside the catalog.
- `docs/agents/repository-map.schema.json`, checked with Ajv 8, accepts the example and one map each for an app, a package, and an API, and rejects 14 invalid maps. These maps are not versioned.
- KZ-E12-T22 and DS-E00-T12 were walked through the stages on paper; the table is in the decision document.
- Open: the pipeline has not run. Discovery of `deliver-task` in new sessions is checked at adoption, and the pilot is KZ-E12-T22.
