---
id: PB-E03-T20
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T14]
---

# Show the business rules in the viewer

## Objective

The viewer lists the business rules of each project by area and opens any rule by its ID.

## Inputs

- `standards/general/playbook-integration.md` — section "Business rules", for the folder layout and the rule format.
- `templates/BUSINESS-RULES-AREA-TEMPLATE.md` — the fields the page shows.
- `scripts/build-roadmap-view.mjs` — where the viewer data is built and which folders it watches.
- `viewer/src/App.tsx` and `viewer/src/components/` — the page and its navigation.

## Expected behavior

- Each project with a `business-rules/` folder shows a "Business rules" entry.
- The entry lists the areas of the product index and, in each area, every rule with its ID, title, and state.
- Searching by rule ID or by words of the title finds the rule.
- Opening a rule shows its fields and examples, and its address ends with the rule anchor, so the link can be shared.
- Editing a rule file updates the open page, as other documents do.

## Deliverables

- Business rules data in `scripts/build-roadmap-view.mjs`, with tests in `scripts/build-roadmap-view.test.mjs`.
- The business rules view in `viewer/src/`.

## Subtasks

- [ ] Read each `projects/<project>/business-rules/` folder into the viewer data, and watch it for changes.
- [ ] Add the project entry, the area list, the search, and the rule view.
- [ ] Test the data builder with a fixture project.

## Validation

- Run `npm test`, `npm run roadmap:check`, and the viewer build; each passes.
- Open the viewer with `npm run roadmap:view`, open a project with rules, search for a rule ID, and open it from a copied address.

## Acceptance criteria

- [ ] A project with a `business-rules/` folder shows its areas and their rules in the viewer.
- [ ] Searching for a rule ID shows that rule first.
- [ ] An address with a rule anchor opens that rule.
- [ ] A saved change to a rule file appears in the open page without a restart.

## Out of scope

- Editing rules or recording owner decisions from the page.

## Result

Cancelled on 2026-12-26 by the owner: the board of [PB-E06](../E06-playbook-board/README.md) replaces the viewer. PB-E06-T08 shows the business rules in its Documents page.
