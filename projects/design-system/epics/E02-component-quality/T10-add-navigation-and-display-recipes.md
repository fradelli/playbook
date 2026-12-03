---
id: DS-E02-T10
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: [DS-E02-T09]
---

# Add the Mira navigation and display recipes

## Objective

Publish the official Mira recipes `tabs`, `breadcrumb`, `pagination`, `avatar`, `spinner`, and `empty`.

## Context

- The roadmap viewer builds breadcrumbs by hand on three pages. Suna draws an avatar with initials by hand.
- `spinner` and `empty` are part of what replaces PendingButton and LoadingRegion in DS-E03-T07 and DS-E03-T08.
- `tabs` and `pagination` have no consumer today.
- [Component Gallery](https://component.gallery/components/) lists 80 examples of tabs, 55 of breadcrumbs, 48 of pagination, and 38 of avatar, read on 2026-12-01.
- DS-E02-T09 changes the same registration files, so it finishes first.

## Decisions

- 2026-12-01, maintainer: admit `tabs` and `pagination` without a consumer, as an exception to the DS-E03 scope, because they are widely used.
- 2026-12-01, maintainer: `spinner` and `empty` move here from DS-E03-T06.
- 2026-12-01, maintainer: `sonner`, `sidebar`, `chart`, and `calendar` stay out of this batch.

## Inputs

- `https://ui.shadcn.com/r/styles/base-mira/{tabs,breadcrumb,pagination,avatar,spinner,empty}.json` — official recipes to adapt.
- `docs/decisions/0006-mira-component-recipes.md` — whole file: Mira, Base UI, and Lucide for new primitives.
- `docs/governance/shared-ui-style.md` — "Recipe source" and "Semantic colors".
- `docs/governance/component-admission.md` — "Required checklist".
- `docs/governance/base-mira-catalog.md` — inventory table and the records added by DS-E02-T09.
- `src/components/button-group/` and its story — pattern for source, test, and story, created by DS-E02-T09.
- `package.json` — `exports`.
- `scripts/validate-package.mjs` — `expectedFiles` and the `--entrypoints` list.
- `src/testing/public-exports.test.ts` and `src/testing/client-boundaries.test.ts` — reviewed lists.
- `fradelli/playbook: viewer/app.js` — `crumb` and its uses, the breadcrumbs to replace.
- `fradelli/nextjs-suna-app: src/components/shared/app-shell/context/context-switcher.tsx` — `optionAvatar`, the avatar drawn by hand.

## Expected behavior

- Tabs: the arrow keys move the focus between enabled tabs, and each tab controls a named panel.
- Breadcrumb: the last item has `aria-current="page"`, and separators are hidden from assistive technology.
- Pagination: the current page has `aria-current="page"`, and the consumer can replace every visible label and accessible name.
- Avatar: the fallback shows when the image is missing or fails to load.
- Spinner: it has a status role, the consumer can replace its accessible name, and the animation stops with reduced motion.

## Deliverables

- `src/components/{tabs,breadcrumb,pagination,avatar,spinner,empty}/` with a public subpath, a test, and a story for each component.
- The six rows and their admission record in `docs/governance/base-mira-catalog.md`, with each difference from the recipe and the exception for `tabs` and `pagination`.
- A minor Changeset.

## Subtasks

- [x] Answer the admission checklist for each component.
- [x] Add `breadcrumb`, `pagination`, and `tabs`.
- [x] Add `avatar`, `spinner`, and `empty`.
- [x] Test the behavior above by keyboard and pointer.
- [x] Register the six subpaths in `package.json`, `scripts/validate-package.mjs`, and the two lists under `src/testing/`.
- [x] Record the recipes in the catalog.

## Validation

- `npm run ci` passes, including `pack:check` with the new subpaths.
- The six stories at 390 and 320 px have no horizontal page scroll.
- `git diff origin/main -- package.json` adds no entry under `dependencies`, `devDependencies`, or `peerDependencies`.

## Acceptance criteria

- [x] `npm pack --dry-run` lists the declarations and the module of the six components.
- [x] Each component has the parts exported by its recipe, and the catalog lists every difference.
- [x] A test covers each line of "Expected behavior".
- [x] No component has fixed copy that the consumer cannot replace.
- [x] `package.json` has no new dependency.

## Out of scope

- Replacing PendingButton and LoadingRegion, which belongs to DS-E03-T07 and DS-E03-T08.
- Replacing NavigationItem, which belongs to DS-E03-T10.

## Risks

- DS-E03-T02 can change how recipe colors are mapped. The catalog lists each manual mapping so that it can be reviewed then.

## Result

Done on 2026-12-02 in `fradelli/design-system` PR #37 (`2daa348`).

- Six subpaths with source, unit test, and story: `tabs`, `breadcrumb`, `pagination`, `avatar`, `spinner`, `empty`. Minor Changeset; release pending in PR #36.
- CI `Validate package` passed on the pull request, and `npm run ci` passed locally with 0 vulnerabilities. The 11 story tests pass at 390 and 320 px.
- Every label and accessible name of Breadcrumb, Pagination, and Spinner can be replaced; a test renders Portuguese labels with no English copy.
- Catalog differences: `muted` mapped to `surface-interactive` and `ring` to `focus-ring`; PaginationLink uses `Button asChild` because Button has no `render` prop; Tabs orientation keyed on `data-orientation`; Spinner adds `motion-reduce:animate-none`.
- Decision, 2026-12-02, maintainer: keep the Base UI Tabs behavior, where a disabled tab stays focusable with the arrow keys but never activates, instead of the task wording.
