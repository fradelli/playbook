---
id: PB-E06-T08
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T07]
---

# Add the Documents and Project pages to the board

## Objective

A user can read the playbook documents and each project page in the board, without a local checkout.

## Inputs

- `docs/decisions/playbook-board.md` — sections "What changes and what stays" and "Pages".
- `viewer/src/pages/Documents.tsx` and `Project.tsx` — the current behavior.
- `templates/BUSINESS-RULES-AREA-TEMPLATE.md` — the fields of a business rule.
- `scripts/project-profiles.mjs` and `scripts/brand-archive.mjs` — profiles and brand kits.

## Deliverables

- The Documents and Project pages, with the business rules of each project inside Documents.
- The documents of the published commit, packed with the board.

## Subtasks

- [ ] Pack the documents, profiles, and brand kits when the image is built.
- [ ] Show the commit of the documents and a link to edit each one on GitHub.
- [ ] Show the epics of the project with their progress.
- [ ] List the business rules by project and area, with a search by ID and title.
- [ ] Resolve links between documents, and links from a document to an item.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A check opens every document and reports broken internal links.

## Acceptance criteria

- [ ] Every document listed by the viewer opens in the board.
- [ ] Each project page offers the same brand files as the viewer.
- [ ] A search for a business rule ID shows that rule first, and its address opens the rule.
- [ ] The page shows the commit that the documents come from.
- [ ] No operation of the board changes a document.

## Out of scope

- Editing documents in the board.

## Result

Not started.
