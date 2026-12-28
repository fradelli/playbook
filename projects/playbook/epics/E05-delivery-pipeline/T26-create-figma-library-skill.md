---
id: PB-E05-T26
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T21]
---

# Create the Figma library skill

## Objective

Figma has the tokens and components of `@fradelli/ui`, with the code as the only source.

## Decisions

- 2026-12-28, owner: the work with Figma starts by taking `@fradelli/ui` to it.
- 2026-12-26, owner: the design system has a single source of truth.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `fradelli/design-system: tokens/` — token sources.
- `fradelli/design-system: src/stories/` — component variants and states.

## Deliverables

- `docs/agents/workflows/sync-figma-library.md`, with entry points in `.claude/skills/sync-figma-library/SKILL.md` and `.agents/skills/sync-figma-library/SKILL.md`.
- The `available` row of `sync-figma-library` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Create the variables and styles from the tokens.
- [ ] Create the components with the variants of the code.
- [ ] Report differences between Figma and the code without changing the code.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Sync the tokens and one component twice. The second run creates nothing.

## Acceptance criteria

- [ ] Every Figma color comes from a design system token.
- [ ] A change made only in Figma is reported and never copied to the code.

## Out of scope

- Screens and prototypes in Figma.

## Result

Not started.
