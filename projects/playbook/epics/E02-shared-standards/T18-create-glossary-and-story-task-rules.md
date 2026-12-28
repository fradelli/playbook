---
id: PB-E02-T18
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the glossary and the story and task rules

## Objective

People and agents write new stories and tasks with one word for each meaning and one set of rules.

## Context

A survey of the roadmap on 2026-12-26 found several words for one meaning, such as "plan" and "program", and one word with several meanings, such as "session". The existing glossary covers only Suna and still uses its former name.

## Decisions

- 2026-12-26, owner: stories, tasks, the glossary, and the rules are in English; a term shown on a screen also records its Portuguese text.
- 2026-12-26, owner: the rules extend `standards/general/writing.md` instead of a second standard.
- 2026-12-26, owner: the glossary applies to new stories and tasks; existing ones change only on request, one at a time.
- 2026-12-26, owner: the wording review is a warning and never blocks a delivery.

## Authorization

On 2026-12-26, the owner approved the terms, the format, and the skill, and asked for this task to be created and carried out in the same worktree, as in the fast track. The owner then authorized the commit and the pull request, without the merge.

## Inputs

- `docs/glossary/domain-glossary.md` — section "Canonical Entity Names", the source of the Suna definitions.
- `standards/general/writing.md` — section "Tasks", which the new rules extend.
- `docs/agents/delivery-pipeline.md` — sections "Skill catalog" and "Skill template", which the new skill must follow.
- `fradelli/nextjs-kaizen-app: messages/pt-BR.json` and `messages/en.json` — the words on the Kaizen screens.
- `fradelli/nextjs-suna-app: src/i18n/messages/pt-BR.json` — the words on the Suna screens.

## Deliverables

- `docs/glossary/glossary.yaml` and `docs/glossary/README.md`.
- `docs/glossary/domain-glossary.md` with a note that the new glossary wins.
- `standards/general/writing.md` with rules W-1 to W-12.
- `templates/STORY-TEMPLATE.md`, and `templates/TASK-TEMPLATE.md` with the origin story.
- Section "Words" in `docs/agents/rules.md`, with its pointer in `CLAUDE.md`.
- `docs/agents/workflows/review-wording.md` with its two entry points, its catalog row, and its call in `docs/agents/workflows/plan-task.md`.

## Subtasks

- [x] Create the glossary and its README.
- [x] Add the story and task rules and the templates.
- [x] Add the section "Words" to the shared rules.
- [x] Create the `review-wording` skill and call it from `plan-task`.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`; each passes.
- Parse `docs/glossary/glossary.yaml` with a YAML parser; every term has the required fields, and every `id` is unique.
- Run `review-wording` on one new task draft; it returns the table and changes no file.

## Acceptance criteria

- [x] Every term in `docs/glossary/glossary.yaml` has `id`, `term`, `category`, `definition`, and `status`.
- [x] Each rule from W-1 to W-12 has an example to avoid and an example to prefer.
- [x] `docs/agents/rules.md` tells the agent to read the glossary before writing a story or task.
- [x] `npm run skill:check` passes with `review-wording` marked as available in the catalog.
- [x] A `review-wording` run asks the owner before it registers a term.

## Out of scope

- Rewriting existing stories, tasks, or screen texts.
- Moving every Suna entity out of `docs/glossary/domain-glossary.md`.
- A script that checks the glossary.

## Result

Done on 2026-12-26: [PR #183](https://github.com/fradelli/playbook/pull/183), squash-merged as `afb4673`.

- 34 terms, 12 writing rules, and the `review-wording` skill for Claude and Codex.
- `roadmap:check`, `skill:check`, 226 tests, and both CI checks passed on the merged head; a YAML parser read the glossary.
- `review-wording` ran on PB-E06-T02 by reading its workflow. It returned two suggestions, changed no file, and left one glossary change for the owner to decide.
- No independent review was done, and no script checks the glossary.
