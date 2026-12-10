---
id: PB-E05-T11
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T06, PB-E05-T10, PB-E02-T03]
---

# Create the frontend and design system skills

## Objective

Interface work in the apps and in the design system follows one procedure for each kind of change.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/frontend/` — rules migrated by PB-E02-T03.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — appearance.
- `fradelli/design-system: docs/governance/component-admission.md` and `versioning-and-releases.md` in the same folder — component rules.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/build-interface.md`, with entry points in `.claude/skills/build-interface/SKILL.md` and `.agents/skills/build-interface/SKILL.md`.
- `docs/agents/workflows/change-component.md`, with entry points in `.claude/skills/change-component/SKILL.md` and `.agents/skills/change-component/SKILL.md`.
- A frontend section in `docs/agents/workflows/write-tests.md`.

## Subtasks

- [ ] `build-interface`: look for the component in the design system first, and read its types before using it.
- [ ] `build-interface`: keep logic out of the markup, and cover loading, empty, error, offline, keyboard, and small screen states.
- [ ] `change-component`: apply the admission rules, stories, tests, accessibility, and breaking change checklist.
- [ ] Split a large screen or migration into slices, with the owner's approval before the first one.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run each skill on one task and record the browser evidence in `Result`.

## Acceptance criteria

- [ ] `build-interface` requires a search in the design system before a new component.
- [ ] `build-interface` lists the states that each screen covers.
- [ ] `change-component` requires the SemVer class of the change.

## Out of scope

- Product rules of one app.

## Result

Not started.
