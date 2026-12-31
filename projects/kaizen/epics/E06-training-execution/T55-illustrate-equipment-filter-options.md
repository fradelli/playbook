---
id: KZ-E06-T55
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Illustrate equipment options in the exercise picker

## Objective

Add only an illustration beside each existing equipment filter option when users create a program, build a workout or add an exercise.

## Inputs

- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T31-add-training-plan-editor.md` — program editor and exercise picker.
- `data/catalogs/equipamentos.json` and `data/catalogs/exercicios.json` — equipment identifiers and exercise associations.
- `docs/product/telas/guia-de-estilo.md` — visual and interaction conventions.

## Deliverables

- Original optimized illustrations in a new `public/exercise-filters/equipment/` directory, a mapping from filter IDs to assets and an inventory of covered options.
- Illustrated rows in the equipment filter, with mapping and accessibility tests.

## Subtasks

- [ ] Inventory the options the picker actually displays. Record aliases, variants and any equipment-free option. Estimate the artwork count from these options rather than the raw catalog size.
- [ ] Define a consistent perspective, framing, contrast and graphite palette aligned with the design system. Review representative free weights, machines and accessories at row size before producing the rest.
- [ ] Create original local artwork for every distinct visible equipment type. Document justified asset reuse. Pair each image with its visible label and existing selection state.

## Validation

Compare every row with its inventory entry on narrow and wide screens. Test both locales, image failure, keyboard and screen reader use, combined filtering by muscle and equipment, and clearing selections.

## Acceptance criteria

- [ ] A coverage test checks every displayed equipment ID against an existing asset or a documented non-equipment state.
- [ ] Visual review distinguishes similar equipment at actual row size without clipping or displacing labels.
- [ ] With images blocked, each option remains selectable, its name is announced once with the correct state and filtered results match the baseline.

## Out of scope

Exclude muscle thumbnails, individual exercise images, catalog expansion and changes to filtering logic.

## Result

Not started.
