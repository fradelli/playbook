---
id: PB-E02-T13
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Keep product business rules in the playbook

## Objective

The integration standard makes `projects/<project>/business-rules/` the only home of approved product business rules and defines how a rule is written and how an app repository links to it.

## Decisions

- 2026-12-14, owner: approved business rules of Suna and Kaizen live only in the playbook, and each app repository links to the revision it implements or consumes. Suna moves first as the pilot; Kaizen follows after the owner reviews its training rules.

## Inputs

- `standards/general/playbook-integration.md` — section "Where a new rule goes", the placement table that sent product rules to the product repository.
- `docs/agents/rules.md` — sections "Project folder" and "Standards".
- `standards/README.md` and `README.md` — the sentences about product business rules.
- `docs/agents/workflows/define-rules.md` — step 4, where approved rules are written.
- `projects/playbook/epics/E02-shared-standards/README.md` — the "Out of scope" line about product business rules.

## Deliverables

- A placement row in `standards/general/playbook-integration.md` that sends business rules of one product to `projects/<project>/business-rules/`.
- A "Business rules" section in the same standard: index and area files, `<PREFIX>-BR-<NNN>` IDs with explicit anchors, language and public-content rules, app links with a pinned merged SHA, and the order for changing a rule.
- `business-rules/` in the project folder layout of `docs/agents/rules.md`.
- Step 4 of `docs/agents/workflows/define-rules.md` writing approved rules to `projects/<project>/business-rules/`.
- `README.md`, `standards/README.md`, and the PB-E02 epic without the rule that business rules stay in the product repository.

## Subtasks

- [x] Split the "One product only" row into business rules (playbook) and how a repository is built (product repository).
- [x] Write the "Business rules" section of the integration standard.
- [x] Add `business-rules/` to the project folder layout and point the `define-rules` workflow at it.
- [x] Search for "product repository" and "business rules" and change only the affected references.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`; each passes.
- Search with `rg -n "business rules" README.md standards docs/agents projects/playbook/epics/E02-shared-standards` and check that no match sends business rules to a product repository.

## Acceptance criteria

- [x] The placement table in `standards/general/playbook-integration.md` sends business rules of one product to `projects/<project>/business-rules/` in the playbook.
- [x] The integration standard defines the rule ID format `<PREFIX>-BR-<NNN>`, the explicit anchor, and the pinned link form `https://github.com/fradelli/playbook/blob/<full-sha>/projects/<project>/business-rules/README.md`.
- [x] The integration standard says the playbook pull request merges before the app pin changes.
- [x] The project folder layout in `docs/agents/rules.md` lists `business-rules/`, and step 4 of `define-rules` names it.
- [x] No document under `README.md`, `standards/`, or `docs/agents/` says that business rules stay in the product repository.

## Out of scope

- Moving any rule. PB-E00-T03 publishes the Suna rules and KZ-E00-T29 the Kaizen rules.
- Linking app repositories, which SU-E00-T05, SU-E00-T06, and KZ-E00-T30 do.

## Result

Merged on 2026-12-14 in PR #119 (`2b5e17d`). Its status stayed `READY` until 2026-12-28, when each criterion was checked on `main` at `be37226`.

- The integration standard has the placement row, the rule IDs, the pinned link, and the merge order. The project layout and `define-rules` name `business-rules/`.
- A search found no document that sends business rules to a product repository.
- CI passed on the pull request. No independent review is recorded.
