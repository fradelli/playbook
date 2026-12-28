---
id: PB-E05-T19
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T11]
---

# Create the layout exploration skill

## Objective

The owner chooses among different layouts, shown as sketches, before a screen is built.

## Decisions

- 2026-12-28, owner: interface skills use only the colors of the design system and never propose a new one.
- 2026-12-28, owner: Kaizen and Suna are extensions of each other. A layout is explored in Kaizen and applies to both.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `docs/agents/workflows/reuse-components.md` — sibling screens.
- `standards/frontend/component-reuse.md` — sibling screens and search order.

## Deliverables

- `docs/agents/workflows/explore-layout.md`, with entry points in `.claude/skills/explore-layout/SKILL.md` and `.agents/skills/explore-layout/SKILL.md`.
- The `available` row of `explore-layout` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Record what the screen must answer, what cannot change, and the complaint about the current screen.
- [ ] Show three concepts and one safe concept as gray sketches, each with its reason, reused components, and risk.
- [ ] Record the chosen concept and the reason for each rejected one.
- [ ] State what Suna needs to receive a layout approved in Kaizen, such as a design system version.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Explore one Kaizen screen and record the choice of the owner in `Result`.

## Acceptance criteria

- [ ] The workflow writes no application code before the owner chooses.
- [ ] Each concept names the design system components it uses and any it lacks.
- [ ] No concept uses a color outside the design system.

## Out of scope

- Building the chosen screen, which `build-interface` owns.
- New colors.

## Result

Not started.
