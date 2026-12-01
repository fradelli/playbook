---
id: DS-E02-T12
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Export the roadmap viewer Lucide icons

## Objective

The public lucide-icons entry exports ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, ExternalLink and X with TypeScript declarations. Existing exports remain available.

## Inputs

- `package.json` — public exports and existing dependencies.
- `docs/governance/shared-ui-style.md` and `docs/governance/iconography.md` — Mira tokens and icon conventions.
- [shadcn/ui Mira icon usage](https://ui.shadcn.com/docs/components/base/button) — recipe reference.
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

- [ ] The public lucide-icons entry exports ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, ExternalLink and X with TypeScript declarations. Existing exports remain available.
- [ ] The public package entry and declarations are present in the tarball.

## Result

Pending.
