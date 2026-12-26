---
id: PB-E06-T14
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T11, PB-E06-T13]
---

# Create the board command-line client for agents

## Objective

An agent can read and change the roadmap from any Fradelli repository with its own token.

## Inputs

- `docs/decisions/playbook-board.md` — section "Agents".
- `scripts/delivery-state.mjs` and `docs/agents/workflows/update-roadmap.md` — what agents read and change today.

## Deliverables

- `scripts/board.mjs`, without packages, with the commands `next`, `show`, `move`, `check`, `comment`, `create`, and `edit`.
- JSON output for scripts, and Markdown output for reading.
- `board/docs/cli.md`.

## Subtasks

- [ ] Read the address and the token from the environment or from a file outside the repositories.
- [ ] Print an item with the section order of `templates/TASK-TEMPLATE.md`.
- [ ] Return a different exit code for a conflict, a refused rule, no access, and no connection.
- [ ] Never repeat a write whose answer is unknown without reading the item first.

## Validation

- `npm test` passes with tests for each command and exit code.
- Run each command on Windows, in PowerShell and in Git Bash.

## Acceptance criteria

- [ ] `show` prints every section of an imported task.
- [ ] A refused move prints the rule and changes nothing.
- [ ] No command prints the token.
- [ ] The history shows the account and the token name of an agent change.

## Out of scope

- Changing the skills: PB-E06-T15.

## Result

Not started.
