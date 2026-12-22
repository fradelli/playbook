---
id: PB-E00-T03
epic: PB-E00
project: playbook
repository: fradelli/playbook
depends_on: [PB-E00-T01]
---

# Publish the Suna business rules in the playbook

## Objective

The approved Suna business rules live in `projects/suna/business-rules/`, with `SU-BR-<NNN>` IDs, and the old Sandicts rules file only points there.

## Decisions

- 2026-12-14, owner: approved business rules stay in the playbook, under `projects/<project>/business-rules/`, and Suna is the pilot of the migration. This replaces the earlier plan to move the Suna rules out of the playbook.

## Inputs

- `standards/general/playbook-integration.md` — section "Business rules", for the layout, IDs, anchors, and language.
- `docs/business-rules/sandicts-business-rules.md` — the current Suna rules, the starting point.
- `docs/product/` — supporting product documents, read for behavior the rules file leaves out.
- `docs/glossary/domain-glossary.md` — the terms the rules use.
- `fradelli/nestjs-suna-api: src/modules/` — use cases and their tests, to check what the API enforces.
- `fradelli/nestjs-suna-api: openapi/suna-api.json` — the API contract the frontend consumes.
- `fradelli/nextjs-suna-app: src/features/` — how the frontend offers actions and handles API refusals.

## Deliverables

- `projects/suna/business-rules/README.md`: the Suna index, linked from `projects/suna/README.md`.
- One file per business area under `projects/suna/business-rules/`, each rule with an `SU-BR-<NNN>` ID, an explicit anchor, a statement, and examples.
- `projects/suna/business-rules/discrepancies.md`: each difference between the current rules and the API, its tests, or the frontend contract, pending owner approval.
- `docs/business-rules/sandicts-business-rules.md` reduced to a short pointer to the Suna index, and every playbook reference updated.

## Subtasks

- [x] Map each rule of the Sandicts file to a business area and an ID.
- [x] Check each rule against the API use cases, their tests, and the frontend contract, and record each gap as a discrepancy.
- [x] Ask the owner to approve the rules and decide each discrepancy, and publish only approved behavior.
- [x] Write the index and area files, and link the index from the Suna project README.
- [x] Replace the old rules file with a pointer and update playbook references with `rg "sandicts-business-rules"`.

## Validation

- Run `npm run roadmap:check` and `git diff --check`; both pass, which proves the relative links in `projects/` resolve.
- Open each anchor link of the index in the GitHub preview of the branch; each lands on its rule.
- Search with `rg "sandicts-business-rules"` and check that each match is the pointer or a historical document.

## Acceptance criteria

- [x] Every rule of `docs/business-rules/sandicts-business-rules.md` has an `SU-BR-<NNN>` rule under `projects/suna/business-rules/` or a recorded reason for leaving it out.
- [x] Every rule has an explicit anchor, a statement, and at least one example.
- [x] Every published rule is approved by the owner, and every open discrepancy is listed in `discrepancies.md`.
- [x] `docs/business-rules/sandicts-business-rules.md` holds only a pointer to the Suna index.

## Out of scope

- Linking the Suna repositories, which SU-E00-T05 and SU-E00-T06 do.
- Moving the other Suna product documents under `docs/product/`, `docs/decisions/`, and `docs/engineering/`; plan their cleanup separately when needed.
- Changing Suna code to match a rule.

## Result

- `projects/suna/business-rules/`: index, eight area files with 79 rules (`SU-BR-001` to `SU-BR-079`), and `discrepancies.md`. The owner approved the first 64 on 2026-12-15 and the other 15 on 2026-12-21, after a second read of Jira that included comments.
- `docs/business-rules/sandicts-business-rules.md` is a pointer, and the `docs/` references point to the index. The pull request maps each section of the old file to its rules or to the reason for leaving it out.
- Merged in PR #123 (`1cf5a24`). `roadmap:check`, `skill:check`, and `npm test` (207) passed; the 79 anchors and every rule link resolve in the GitHub rendering of `main`.
- Open point: the decisions marked `Pending` in `discrepancies.md` wait for the owner.
