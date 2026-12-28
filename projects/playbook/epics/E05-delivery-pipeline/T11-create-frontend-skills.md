---
id: PB-E05-T11
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T06, PB-E05-T10, PB-E05-T17]
---

# Create the interface building skill

## Objective

Every screen of an application is built through one procedure, from its texts to its review.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

- 2026-12-28, owner: interface skills use only the colors of the design system and never propose a new one.
- 2026-12-28, owner: `change-component` moves to PB-E05-T21, and this task no longer waits for PB-E02-T03, because the frontend standards it needs exist.

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/frontend/component-reuse.md`, `standards/frontend/react-hook-form.md`, and `standards/frontend/react-review.md` — frontend rules.
- `docs/agents/workflows/review-interface.md` — the check that closes the work.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — appearance.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/build-interface.md`, with entry points in `.claude/skills/build-interface/SKILL.md` and `.agents/skills/build-interface/SKILL.md`.
- A frontend section in `docs/agents/workflows/write-tests.md`.

## Subtasks

- [ ] `build-interface`: write the screen texts before the code.
- [ ] `build-interface`: look for the component in the design system first, and read its types before using it.
- [ ] `build-interface`: keep logic out of the markup, and cover loading, empty, error, offline, keyboard, and small screen states.
- [ ] `build-interface`: run `review-interface` on the result.
- [ ] Split a large screen or migration into slices, with the owner's approval before the first one.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the skill on one task and record the browser evidence in `Result`.

## Acceptance criteria

- [ ] `build-interface` requires a search in the design system before a new component.
- [ ] `build-interface` lists the states that each screen covers.
- [ ] `build-interface` requires the screen texts before the code and `review-interface` after it.

## Out of scope

- Product rules of one app.

## Result

Not started.
