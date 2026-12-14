---
id: KZ-E00-T29
epic: KZ-E00
project: kaizen
repository: fradelli/playbook
depends_on: [PB-E00-T03]
external: [Owner approves the Kaizen rules review]
---

# Publish the approved Kaizen business rules in the playbook

## Objective

The Kaizen business rules the owner approved live in `projects/kaizen/business-rules/`, with `KZ-BR-<NNN>` IDs, and each Kaizen source section has a recorded destination or retention reason.

## Context

On 2026-12-14 a review listed every Kaizen training rule from the code of fradelli/nextjs-kaizen-app#120 (merged as `6e72ca3`), with a suggestion under three decisions and a blank owner decision for each rule and open question. The draft is the untracked folder `output/kaizen-training-rules/` of the local playbook checkout. Suna goes first as the pilot.

## Inputs

- `standards/general/playbook-integration.md` — section "Business rules".
- The owner's approved review, committed in the playbook before the work starts; record its commit. If approvals arrive by area, use only the approved areas, and check that the reviewed code is still current before copying.
- `fradelli/nextjs-kaizen-app: docs/product/telas/agenda-regras-de-produto.md`, `execucao.md`, `planos.md`, `medidas.md`, and `meu-dia.md` in the same folder — product rule candidates.
- `fradelli/nextjs-kaizen-app: docs/guides/TRAINING-RULES.md` — training domain rules inherited from the private snapshot.
- `fradelli/nextjs-kaizen-app: docs/guides/NUTRITION.md` — nutrition behavior, moved only after the owner approves it for public specification.
- `fradelli/nextjs-kaizen-app: src/features/` — server code and tests, to tell an approved product rule from an implementation detail.
- `projects/kaizen/epics/E00-repository-governance/T14-analyze-documentation-for-claude.md` and `T15-apply-approved-documentation-reorganization.md` — overlapping documentation work.

## Deliverables

- `projects/kaizen/business-rules/README.md`: the Kaizen index, linked from `projects/kaizen/README.md`.
- One file per business area under `projects/kaizen/business-rules/`, each rule with a `KZ-BR-<NNN>` ID, an explicit anchor, a statement, and examples.
- `projects/kaizen/business-rules/inventory.md`: each source section, with its destination or the reason it stays in the app, and the owner decision on `NUTRITION.md`.

## Subtasks

- [ ] Record the commit of the approved review and check that its code is still current.
- [ ] Inventory each source section and check overlap with KZ-E00-T14 and KZ-E00-T15.
- [ ] Ask the owner what `NUTRITION.md` may publish, and record the answer in the inventory.
- [ ] Write the index and the area files from approved behavior only.

## Validation

- Run `npm run roadmap:check` and `git diff --check`; both pass.
- Open each anchor link of the index in the GitHub preview of the branch; each lands on its rule.
- For each inventory row, check that the destination rule exists or the retention reason is written.

## Acceptance criteria

- [ ] Every published rule matches an approved owner decision of the recorded review commit.
- [ ] Every rule has a `KZ-BR-<NNN>` ID, an explicit anchor, a statement, and at least one example.
- [ ] `inventory.md` gives each source section a destination or a retention reason.
- [ ] No published file holds private records, personal context, or credentials.

## Out of scope

- Changing Kaizen behavior to follow a review suggestion; each intentional change is its own app task.
- Implementation guidance and design assets, which stay in the app.
- Linking the Kaizen repository, which KZ-E00-T30 does.

## Result

Not started.
