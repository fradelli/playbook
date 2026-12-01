---
id: DS-E02-T11
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a stacked distribution bar

## Objective

Segments reflect their share of the total. A text legend exposes each label and count. A zero total produces an explicit empty state without invalid widths.

## Inputs

- `package.json` — public exports and existing dependencies.
- `docs/governance/shared-ui-style.md` and `docs/governance/iconography.md` — Mira tokens and icon conventions.
- [shadcn/ui Charts](https://ui.shadcn.com/docs/components/base/chart) — recipe reference.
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

- [ ] Segments reflect their share of the total. A text legend exposes each label and count. A zero total produces an explicit empty state without invalid widths.
- [ ] The public package entry and declarations are present in the tarball.

## Result

Pending.
