---
id: DS-E02-T09
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add an accessible search control

## Objective

Arrow keys move between supplied results. Enter selects the active result. Escape closes the popup and restores input focus. An empty query or result set has an accessible state.

## Inputs

- `package.json` — public exports and existing dependencies.
- `docs/governance/shared-ui-style.md` and `docs/governance/iconography.md` — Mira tokens and icon conventions.
- [shadcn/ui Combobox](https://ui.shadcn.com/docs/components/base/combobox) — recipe reference.
- `fradelli/playbook: viewer/app.js` and `fradelli/playbook: viewer/index.html` — consumer behavior.

## Deliverables

- A typed public package entry or additive exports on the existing entry.
- A catalog example and a Changeset for the public API.

## Subtasks

- [ ] Check the published types and the shadcn/ui reference before changing the package.
- [ ] Expose the minimum API using the existing Mira tokens and icon conventions.
- [ ] Record the manual browser result and run the existing package gates.

## Validation

Run `npm run ci` and `npm run pack:check`. Inspect the catalog example at 320 and 390 px and verify the behavior below.

## Acceptance criteria

- [ ] Arrow keys move between supplied results. Enter selects the active result. Escape closes the popup and restores input focus. An empty query or result set has an accessible state.
- [ ] The public package entry and declarations are present in the tarball.

## Result

Pending.
