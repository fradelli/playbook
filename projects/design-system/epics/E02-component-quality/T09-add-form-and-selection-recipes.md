---
id: DS-E02-T09
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add the Mira form and selection recipes

## Objective

Publish the official Mira recipes `textarea`, `input-group`, `combobox`, `toggle`, `toggle-group`, and `button-group`.

## Context

- The roadmap viewer has a hand-made search and a hand-made segmented control. A Suna prototype has a hand-made combobox.
- `combobox` uses `button` and `input-group`. `input-group` uses `button`, `input`, and `textarea`. `toggle-group` uses `toggle`.
- `command` is not used: it needs `cmdk`, and `combobox` needs no new dependency.
- The Base UI ToggleGroup in single mode emits an empty array when the selected item is pressed again.
- DS-E03-T02 is not done, so recipe colors are mapped to package tokens by hand, as in Table and Progress.

## Decisions

- 2026-12-01, maintainer: new components come from the shadcn/ui recipes, in batches of components that are widely used, in use, or planned.
- 2026-12-01, maintainer: `textarea`, `input-group`, and `button-group` move here from DS-E03-T11.
- 2026-12-01, maintainer: DS-E02-T09 and DS-E02-T12 run at the same time.

## Inputs

- `https://ui.shadcn.com/r/styles/base-mira/{textarea,input-group,combobox,toggle,toggle-group,button-group}.json` — official recipes to adapt.
- `docs/decisions/0006-mira-component-recipes.md` — whole file: Mira, Base UI, and Lucide for new primitives.
- `docs/governance/shared-ui-style.md` — "Recipe source" and "Semantic colors".
- `docs/governance/component-admission.md` — "Required checklist".
- `docs/governance/base-mira-catalog.md` — inventory table and "Table and Progress", the record of an adapted recipe.
- `src/components/progress/` and `src/stories/components/progress/Progress.stories.tsx` — pattern for source, test, and story.
- `package.json` — `exports`.
- `scripts/validate-package.mjs` — `expectedFiles` and the `--entrypoints` list.
- `src/testing/public-exports.test.ts` and `src/testing/client-boundaries.test.ts` — reviewed lists.
- `fradelli/playbook: viewer/app.js` — "Global search" and `projectFilter`, the behavior that the components replace.
- `fradelli/playbook: viewer/index.html` — `div.search`.

## Expected behavior

- Combobox: the arrow keys move through the results that the consumer supplies and wrap at both ends.
- Combobox: Enter selects the highlighted result, and Escape closes the popup with the focus on the input.
- Combobox: a search with no result shows `ComboboxEmpty`, and each result accepts a secondary text.
- ToggleGroup: with the documented single-selection pattern, exactly one enabled item stays selected.

## Deliverables

- `src/components/{textarea,input-group,combobox,toggle,toggle-group,button-group}/` with a public subpath, a test, and a story for each component.
- A Combobox story with results supplied by the consumer and a secondary text.
- A ToggleGroup story with the single-selection pattern that ignores an empty value.
- The six rows and their admission record in `docs/governance/base-mira-catalog.md`, with each difference from the recipe.
- A minor Changeset.

## Subtasks

- [ ] Answer the admission checklist for each component.
- [ ] Add `textarea`, `input-group`, and `button-group`.
- [ ] Add `combobox`, and test the behavior above by keyboard and pointer.
- [ ] Add `toggle` and `toggle-group`, and test the single-selection pattern by keyboard and pointer.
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
- [ ] `package.json` has no new dependency.
- [ ] The pull request changes no file that DS-E02-T12 owns.

## Out of scope

- The `/` shortcut, filtering, and navigation of the viewer search, which stay in the consumer.
- The ghost variant of the fields.
- `docs/governance/iconography.md`, `src/lucide-icons/`, `src/stories/foundations/Icons.stories.tsx`, `fixtures/next-consumer/`, and `scripts/test-icon-next-fixture.mjs`, which DS-E02-T12 owns.

## Risks

- DS-E03-T02 can change how recipe colors are mapped. The catalog lists each manual mapping so that it can be reviewed then.

## Result

Not started.
