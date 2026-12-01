---
id: DS-E03-T11
epic: DS-E03
project: design-system
repository: fradelli/design-system
depends_on: [DS-E03-T03, DS-E03-T05]
---

# Admit the Drawer recipe

## Objective

Add the Mira Drawer recipe and replace the responsive modal CSS.

## Context

- `src/styles/styles.css` turns Dialog and AlertDialog into bottom sheets below 48rem with unlayered CSS; the Mira Drawer recipe covers this pattern with `@base-ui/react`.
- DS-E02-T09 and DS-E02-T10 admit the recipes chosen on 2026-12-01. The remaining missing recipes wait for a real consumer.

## Decisions

- 2026-12-01, maintainer: `textarea`, `input-group`, and `button-group` move to DS-E02-T09.

## Inputs

- `https://ui.shadcn.com/r/styles/base-mira/drawer.json` — official recipe.
- `src/styles/styles.css` — responsive modal rules.
- `docs/governance/component-admission.md` — checklist.

## Deliverables

- `src/components/drawer/` with a public subpath, a story, and a test.
- The responsive modal CSS removed or replaced by a documented Drawer pattern.
- A minor Changeset.

## Subtasks

- [ ] Add the recipe with package tokens.
- [ ] Decide how responsive dialogs use Drawer and remove the CSS override.
- [ ] Record the admission in the catalog.

## Validation

- `npm run ci` passes, including `pack:check` with the new subpath.

## Acceptance criteria

- [ ] `@fradelli/ui/drawer` is a published entry point.
- [ ] `src/styles/styles.css` has no unlayered rule that changes Dialog or AlertDialog layout.

## Result

Not started.
