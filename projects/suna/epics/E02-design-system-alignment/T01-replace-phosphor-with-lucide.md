---
id: SU-E02-T01
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E16-T02]
---

# Replace the Phosphor icons with Lucide

## Objective

The Suna frontend draws its icons with Lucide, as the design system asks.

## Context

- `fradelli/design-system: docs/governance/shared-ui-style.md` asks for Lucide icons.
- At `b62bc74`, 41 files under `src/` name `@phosphor-icons`, and `package.json` depends on `@phosphor-icons/react`.
- The `lucide-icons` entry of `@fradelli/ui` exports only `Trash2` on 2026-11-28, so it does not cover the icons that Suna uses.

## Decisions

- 2026-11-29, maintainer: create this task with priority `P3`.
- 2026-12-24, owner: do it as part of the frontend foundation, after the move to pnpm. The priority becomes `P1`.

## Inputs

- `package.json` — the `@phosphor-icons/react` dependency.
- `src/` — the files that import `@phosphor-icons/react` or its `ssr` entry.
- `fradelli/design-system: package.json` — the `lucide-react` version that the design system pins.

## Deliverables

- The files under `src/` that use Phosphor, with Lucide icons.
- `package.json` and `pnpm-lock.yaml` with `lucide-react` at the exact version that the design system pins, and without `@phosphor-icons/react`.

## Subtasks

- [ ] List every Phosphor icon in use with its Lucide equivalent, and ask the maintainer about each one without an equivalent.
- [ ] Replace the icons, including filled variants.
- [ ] Keep the accessible name of each icon-only control.
- [ ] Remove the Phosphor dependency.

## Validation

- The lint, type, test, and build commands of `package.json` pass.
- `rg -n "phosphor" src package.json pnpm-lock.yaml` finds nothing.
- The pages that changed are inspected at 390 px and on desktop.

## Acceptance criteria

- [ ] No file under `src/` imports a Phosphor icon.
- [ ] `package.json` and `pnpm-lock.yaml` have no Phosphor package.
- [ ] Every icon-only control still has an accessible name.

## Out of scope

- The Suna logo.
- Upgrading `@fradelli/ui`.

## Result

Not started.
