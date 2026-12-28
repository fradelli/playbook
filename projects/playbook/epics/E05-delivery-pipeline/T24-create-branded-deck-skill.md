---
id: PB-E05-T24
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the branded deck skill

## Objective

Presentations of Kaizen, Suna, and fradelli use the approved brand kits.

## Decisions

- 2026-12-28, owner: presentations use the Kaizen, Suna, and fradelli brands.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `brands/kaizen/`, `brands/suna/`, and `brands/fradelli/` — approved brand kits.
- `docs/agents/rules.md` — Project profiles and brands.

## Deliverables

- `docs/agents/workflows/create-deck.md`, with entry points in `.claude/skills/create-deck/SKILL.md` and `.agents/skills/create-deck/SKILL.md`.
- The `available` row of `create-deck` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Take the logo from the brand kit and the colors and fonts from the design system.
- [ ] Write the outline and get it approved before the slides.
- [ ] Inspect every slide for cut text, contrast, and unsupported numbers.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Create one short deck for each brand and record the inspection in `Result`.

## Acceptance criteria

- [ ] A deck uses only artwork from the selected brand kit.
- [ ] Each number in a deck has a source.

## Out of scope

- Videos, which PB-E05-T25 owns.

## Result

Not started.
