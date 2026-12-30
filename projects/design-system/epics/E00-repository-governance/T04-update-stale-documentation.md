---
id: DS-E00-T04
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Update stale documentation

## Objective

Make the README, the Mira catalog, the ADR statuses, and the admission table match the published package.

## Context

- `README.md` lists 22 of the 41 public subpaths and links Kaizen to `fradelli/kaizen-app` instead of `fradelli/nextjs-kaizen-app`.
- `docs/governance/base-mira-catalog.md` marks accordion, context-menu, tooltip, and kbd as absent although they exist.
- ADR 0002 is still `Accepted` although ADR 0006 supersedes its headless restriction; ADR 0003 and 0004 still say publication is pending.
- `docs/governance/component-admission.md` keeps `StatusBadge` local, but `@fradelli/ui/status-badge` is exported.

## Inputs

- `package.json` — `exports`.
- `README.md` — "Normative sources" and "Consumers".
- `docs/governance/base-mira-catalog.md` — inventory table.
- `docs/decisions/0002-native-accessible-primitives.md`, `0003-shared-glass-visual-language.md`, `0004-consistent-component-composition.md` — status lines.
- `docs/governance/component-admission.md` — "Initial examples".

## Deliverables

- `README.md`, `docs/governance/base-mira-catalog.md`, `docs/governance/component-admission.md`, and the three ADR status lines updated.

## Subtasks

- [x] List every public subpath in the README, or point to a generated list.
- [x] Fix the Kaizen repository link.
- [x] Update the catalog rows for existing components.
- [x] Mark ADR 0002 as superseded in part by ADR 0006 and update ADR 0003 and 0004 statuses without rewriting their decisions.
- [x] Align the `StatusBadge` row with the package.

## Validation

- Every `package.json` export appears in the README.
- `npm run format:check` and `git diff --check` pass.

## Acceptance criteria

- [x] `README.md`, the Mira catalog, and the admission table list every component exported by `package.json` as present, and none lists a non-exported component as present.
- [x] ADR 0002 is marked superseded in part by ADR 0006, and ADR 0003 and 0004 no longer say publication is pending.

## Result

Done on 2026-12-29: [design system PR #61](https://github.com/fradelli/design-system/pull/61), merged into `main` as `f267fbf`.

- Catalog: ten exported components were marked absent, and six of their rows were joined in one line above the title. A comparison with the `exports` of `package.json` finds no difference now.
- README: its list already had every public component subpath. The Kaizen link was corrected, and the Sandicts link too, because it had an old repository name.
- ADR 0002, 0003, and 0004: only the status line changed. ADR 0002 also names ADR 0011, which replaces the native dialog and popover.
- Admission guide: `StatusBadge` is admitted.
- `npm run ci` passed in GitHub CI. No Changeset: the components did not change.
