---
id: SU-E02-T01
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Use the fonts and the icons of Kaizen

## Objective

The Suna frontend uses IBM Plex Sans, Figtree, and Lucide, as Kaizen does.

## Context

- `fradelli/design-system: docs/governance/shared-ui-style.md` asks for Lucide icons.
- At `b62bc74`, 41 files under `src/` name `@phosphor-icons`, and `package.json` depends on `@phosphor-icons/react`.
- The `lucide-icons` entry of `@fradelli/ui` exports only `Trash2` on 2026-11-28, so it does not cover the icons that Suna uses.

## Decisions

- 2026-11-29, maintainer: create this task with priority `P3`.
- 2026-12-24, owner: Suna follows the design pattern of Kaizen in everything. The task now includes the fonts, has priority `P1`, and starts now.

## Inputs

- `src/app/layout.tsx` — the Inter font.
- `fradelli/nextjs-kaizen-app: src/app/fonts.ts` — the fonts to use.
- `scripts/prototype-icon-manifest.mjs`, `scripts/sync-prototype-icons.mjs`, and `scripts/sync-visual-system.mjs` — the icons and the font of the static prototypes.
- `package.json` — the `@phosphor-icons/react` dependency.
- `src/` — the files that import `@phosphor-icons/react` or its `ssr` entry.
- `fradelli/design-system: package.json` — the `lucide-react` version that the design system pins.

## Deliverables

- `src/app/fonts.ts` with IBM Plex Sans and Figtree, in place of Inter.
- The static prototypes with the same fonts and icons.
- `docs/frontend/sandicts-mvp-visual-system.md` and the documents that name Inter or Phosphor, with the new rule.
- The files under `src/` that use Phosphor, with Lucide icons.
- `package.json` and `package-lock.json` with `lucide-react` at the exact version that the design system pins, and without `@phosphor-icons/react`.

## Subtasks

- [x] Replace Inter with the fonts of Kaizen.
- [x] List every Phosphor icon in use with its Lucide equivalent, and ask the maintainer about each one without an equivalent.
- [x] Replace the icons, including filled variants.
- [x] Keep the accessible name of each icon-only control.
- [x] Remove the Phosphor dependency.

## Validation

- The lint, type, test, and build commands of `package.json` pass.
- `rg -n "phosphor" src package.json package-lock.json` finds nothing.
- The pages that changed are inspected at 390 px and on desktop.

## Acceptance criteria

- [x] Text uses IBM Plex Sans and titles use Figtree. Roboto stays only in the wordmark.
- [x] No file under `src/` imports a Phosphor icon.
- [ ] `package.json` and `package-lock.json` have no Phosphor package.
- [x] Every icon-only control still has an accessible name.

## Out of scope

- The Suna logo.
- Upgrading `@fradelli/ui`.

## Result

Done on 2026-12-24 with [Suna PR #96](https://github.com/fradelli/nextjs-suna-app/pull/96), merged into `developer` as `8ae0b05`. The owner approved the screenshots before the merge.

- Every Phosphor icon had a Lucide equivalent. The residue check of the repository now rejects Phosphor and Inter.
- The six CI checks passed. Locally, 277 unit tests and 32 end-to-end tests passed.
- One criterion is not met: `package-lock.json` still has `@phosphor-icons/react`, because `@fradelli/ui` 0.10.0 depends on it. Suna no longer uses it; removing it needs a design system change.
- Safari, Firefox, and screen readers were not tested.
