---
id: PB-E06-T13
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T04, PB-E06-T06]
---

# Add the Administration page to the board

## Objective

An administrator can manage accounts, projects, and tokens in the board.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Accounts", "Access", and "Agents".
- `board/docs/authentication.md` — account operations from PB-E06-T03.

## Deliverables

- The Administration page.
- Operations for projects, repositories, and API tokens.

## Subtasks

- [ ] Create, disable, and change the role of accounts, and copy a one-use link.
- [ ] Create and archive projects, with a unique prefix and their repositories.
- [ ] Create and revoke tokens; show the value once.
- [ ] Record each administrative change with its author.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Tests call each operation as `admin`, `member`, `reader`, and with a token.

## Acceptance criteria

- [ ] Only an `admin` opens the page or calls its operations.
- [ ] A token value is shown once, and the database keeps only its hash.
- [ ] A revoked token stops working on the next request.
- [ ] A project prefix cannot change after its first item.

## Out of scope

- Permissions by project.

## Result

Not started.
