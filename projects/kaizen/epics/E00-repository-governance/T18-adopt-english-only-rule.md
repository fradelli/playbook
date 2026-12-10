---
id: KZ-E00-T18
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E00-T17]
---

# Adopt the English-only rule

## Objective

Every document, instruction, code comment, test name, and script message in the Kaizen repository is in English, following `fradelli/playbook: CLAUDE.md` (section "Language"). Product copy shown to end users stays in the message catalogs.

## Context

On 2026-11-23, 266 of the 277 Markdown files in the repository were in Portuguese, and `AGENTS.md` required PT-BR. The roadmap was already translated when it moved to the playbook (PB-E01-T02). Some playbook tasks quote Portuguese headings of Kaizen documents, such as sections of `docs/architecture/TARGET-ARCHITECTURE.md`; those references must follow the new English headings.

Product copy is already internationalized with `next-intl` in English and Portuguese (KZ-E09-T09); Spanish comes in [KZ-E09-T11](../E09-future-evolution/T11-add-spanish-product-copy.md).

## Decisions

- 2026-12-10, owner: the whole repository is written in English. Product copy is kept in English, Portuguese, and Spanish through internationalization, in KZ-E09-T11.
- 2026-12-10, owner: project repositories keep only documents specific to the project. A Kaizen document that applies to every Fradelli project moves to the playbook, through PB-E02-T03, instead of being translated here.
- 2026-12-10, owner: this task takes over KZ-E09-T07, cancelled.

## Inputs

- `AGENTS.md` and `CLAUDE.md` — the PT-BR language rule.
- `docs/` — documentation to translate.
- `.github/pull_request_template.md` — Portuguese headings.
- `scripts/` — Portuguese messages of the validation scripts.
- `fradelli/playbook: projects/kaizen/` — tasks that quote Portuguese document headings.

## Deliverables

- `AGENTS.md` and `CLAUDE.md` stating the English-only rule.
- Documentation, PR template, and script messages in English.
- Playbook task references updated to the new English headings, in a playbook pull request.
- `messages/` and other end-user copy unchanged.
- A list of the Kaizen documents that apply to every project, left for PB-E02-T03 instead of translated.

## Subtasks

- [ ] Change the language rule in the agent instructions.
- [ ] List the documents that apply to every Fradelli project and leave them for PB-E02-T03.
- [ ] Translate the remaining documentation, keeping file paths stable or updating every link.
- [ ] Translate code comments and test names.
- [ ] Translate the PR template and the script messages, with their tests.
- [ ] Update the playbook references to translated headings.

## Validation

- `pnpm run ci` passes.
- A search for common Portuguese words outside `messages/` and quoted interface text finds no prose.

## Acceptance criteria

- [ ] No repository document, instruction, code comment, test name, or script message is written in Portuguese, except end-user copy.
- [ ] Documents that apply to every Fradelli project are listed for PB-E02-T03, not translated in Kaizen.

## Out of scope

- Product copy and the Spanish catalog: [KZ-E09-T11](../E09-future-evolution/T11-add-spanish-product-copy.md).
- Moving the shared documents to the playbook: PB-E02-T03.
- Immutable historical evidence, which keeps its original text.

## Result

Not started.
