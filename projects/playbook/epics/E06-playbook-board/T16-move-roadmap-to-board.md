---
id: PB-E06-T16
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T05, PB-E06-T08, PB-E06-T12, PB-E06-T15, PB-E06-T21, PB-E06-T22, PB-E06-T23, PB-E06-T24, PB-E06-T25]
external: [Owner authorizes the freeze and the move]
---

# Move the roadmap to the board

## Objective

The board becomes the only source of the roadmap, with every item of the last Markdown version in its new organization.

## Inputs

- `docs/decisions/playbook-board.md` — section "The move".
- `board/docs/operations.md` — backup and restore, from PB-E06-T05.
- The comparison report of PB-E06-T06.
- `board/conversion/` — from PB-E06-T20 to PB-E06-T25.

## Deliverables

- The final import and its report.
- The Git tag `roadmap-markdown-final`.
- The setting of PB-E06-T15 changed to the board.

## Subtasks

- [ ] Confirm that the project repository tasks planned by PB-E06-T15 are `DONE`.
- [ ] Add to the conversion files the items created after their approval, and show them to the owner.
- [ ] Agree on the freeze with every open agent session, and merge or close open planning pull requests.
- [ ] Run the import in trial mode, and show the owner what differs.
- [ ] Import, compare, back up, and restore.
- [ ] Create the tag, change the setting, and make `roadmap:check` refuse roadmap edits after the tag.
- [ ] Create the owner and agent accounts and tokens.
- [ ] Deliver one real task through the board.

## Validation

- Compare every status, priority, dependency, and checkbox with the tagged commit through the old IDs; each difference comes from a conversion file.
- Two users change different tasks at the same time, and both changes stay.

## Acceptance criteria

- [ ] The report shows no unexplained difference.
- [ ] A backup taken after the import was restored.
- [ ] The rules tell agents to change status only in the board.
- [ ] One real task was started and finished in the board.

## Out of scope

- Deleting the Markdown: PB-E06-T17.

## Risks

- An agent session that still edits Markdown creates a second truth. The freeze, the setting, and `roadmap:check` prevent it.

## Result

Not started.
