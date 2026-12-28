---
id: PB-E05-T21
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T11]
---

# Create the component change skill

## Objective

Every change to a design system component follows the same admission, evidence, and release steps.

## Decisions

- 2026-12-28, owner: separate this skill from PB-E05-T11, so that it does not delay `build-interface`.
- 2026-12-28, owner: interface skills use only the colors of the design system and never propose a new one.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `fradelli/design-system: docs/governance/component-admission.md` — component rules.
- `fradelli/design-system: docs/governance/versioning-and-releases.md` — release rules.

## Deliverables

- `docs/agents/workflows/change-component.md`, with entry points in `.claude/skills/change-component/SKILL.md` and `.agents/skills/change-component/SKILL.md`.
- The `available` row of `change-component` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Apply the admission rules before a new component.
- [ ] Require stories, tests, accessibility, and the breaking change checklist.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Run the skill on one design system task and record the evidence in `Result`.

## Acceptance criteria

- [ ] `change-component` requires the SemVer class of the change.
- [ ] `change-component` requires a story for each new variant and state.

## Out of scope

- Building application screens.

## Result

Not started.
