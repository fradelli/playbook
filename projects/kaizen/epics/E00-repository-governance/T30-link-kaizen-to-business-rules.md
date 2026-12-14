---
id: KZ-E00-T30
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E00-T29]
---

# Link Kaizen to the playbook business rules

## Objective

The Kaizen README links to the live Kaizen business rules and pins the revision the app implements, and the app keeps no duplicate rule text.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — section "Business rules", subsection "Linking an app repository".
- `fradelli/playbook: projects/kaizen/business-rules/inventory.md` — each source section and its destination.
- `README.md` — the root entry point.
- `CLAUDE.md` — the reading order for agents.
- `docs/README.md` and `docs/CATALOG.md` — the documentation index.

## Deliverables

- `README.md` with a link to the live Kaizen index and a pinned link to the full SHA of the merged playbook commit the app implements.
- `CLAUDE.md` and the documentation index routing business-rule readers to the README links.
- Each source section moved to the playbook reduced to a link, after the link is verified.
- A CHANGELOG entry.

## Subtasks

- [ ] Choose the merged playbook commit whose rules match the app behavior.
- [ ] Add the live and pinned links to `README.md`, and route `CLAUDE.md` and the documentation index to them.
- [ ] Replace each moved source section with a link, and update every link that pointed to it.

## Validation

- Open the live and pinned links; both resolve, and the pinned SHA is on `fradelli/playbook` `main`.
- Run `pnpm docs:check` and `git diff --check`; both pass.
- For each inventory row with a playbook destination, check that the app keeps only a link.

## Acceptance criteria

- [ ] `README.md` links to `projects/kaizen/business-rules/README.md` on `main` and to the same file at a full merged playbook SHA.
- [ ] `CLAUDE.md` sends business-rule readers to the README links.
- [ ] No app document repeats the text of a rule published in the playbook.

## Out of scope

- Changing application code.

## Result

Not started.
