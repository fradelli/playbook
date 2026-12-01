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

- [ ] Answer the admission checklist for each component.
- [ ] Add `breadcrumb`, `pagination`, and `tabs`.
- [ ] Add `avatar`, `spinner`, and `empty`.
- [ ] Test the behavior above by keyboard and pointer.
- [ ] Register the six subpaths in `package.json`, `scripts/validate-package.mjs`, and the two lists under `src/testing/`.
- [ ] Record the recipes in the catalog.

## Validation

- `npm run ci` passes, including `pack:check` with the new subpaths.
- The six stories at 390 and 320 px have no horizontal page scroll.
- `git diff origin/main -- package.json` adds no entry under `dependencies`, `devDependencies`, or `peerDependencies`.

## Acceptance criteria

- [ ] `npm pack --dry-run` lists the declarations and the module of the six components.
- [ ] Each component has the parts exported by its recipe, and the catalog lists every difference.
- [ ] A test covers each line of "Expected behavior".
- [ ] No component has fixed copy that the consumer cannot replace.
- [ ] `package.json` has no new dependency.

## Out of scope

- Replacing PendingButton and LoadingRegion, which belongs to DS-E03-T07 and DS-E03-T08.
- Replacing NavigationItem, which belongs to DS-E03-T10.

## Risks

- DS-E03-T02 can change how recipe colors are mapped. The catalog lists each manual mapping so that it can be reviewed then.

## Result

Not started.
