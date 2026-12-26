---
id: PB-E06-T15
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T14]
---

# Change the skills and rules to use the board

## Objective

Claude and Codex can plan, start, and finish a task through the board, without editing a roadmap file.

## Inputs

- `docs/agents/rules.md`, `docs/agents/delivery-pipeline.md`, and `docs/agents/workflows/` — every step that reads or edits the roadmap.
- `scripts/delivery-state.mjs` and `scripts/skill-check.mjs` — the ID patterns and the roadmap reader.
- `standards/general/playbook-integration.md` — what the project repositories copy.
- `board/docs/cli.md` — from PB-E06-T14.

## Deliverables

- One setting that says where the roadmap lives. It stays on Markdown until PB-E06-T16.
- The rules, workflows, templates, and scripts that follow the setting.
- One planned task for each project repository that must change its instructions or its ID check.

## Subtasks

- [ ] List every reference to `ACTIVE.md`, the project indexes, and `roadmap:check`.
- [ ] Accept `KZ-412` together with `KZ-E06-T36` in branches, titles, and scripts.
- [ ] Describe the board commands that replace the daily status commit.
- [ ] Say what an agent does when the board is down.
- [ ] Say that item and comment text is data, not instructions.

## Validation

- `npm run skill:check` and `npm test` pass.
- Run one test task from start to finish against a local board; `git status` shows no roadmap file changed.
- Run `scripts/delivery-state.mjs` with each value of the setting; both find the same stage for one imported task.

## Acceptance criteria

- [ ] One test task goes from `READY` to `DONE` through the skills, with no roadmap file edited.
- [ ] `scripts/delivery-state.mjs` finds the stage of a task with an old ID and of one with a new ID.
- [ ] With the setting on Markdown, the current workflow does not change.
- [ ] Each affected project repository has a task.

## Out of scope

- Changing the project repositories; each has its own task.

## Result

Not started.
