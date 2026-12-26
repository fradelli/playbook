# PB-E06 — Playbook board

## Expected outcome

Several users and agents plan and follow every Fradelli project in one web app, and the roadmap lives in its database instead of Markdown.

## Decisions

- 2026-12-26, owner: the database replaces the roadmap Markdown.
- 2026-12-26, owner: the API is in C#, like the Kaizen API.
- 2026-12-26, owner: the Matrix, Map, and Graph pages are removed; the graph becomes part of the item page.
- 2026-12-26, owner: new IDs are `KZ-1`, `KZ-2`; old IDs do not change.

The [decision document](../../../../docs/decisions/playbook-board.md) has the architecture, the data model, and the open questions.

## Scope

- The API, the database, and the web app, with accounts and roles.
- The import of the current roadmap, and the move to the board.
- The command-line client and the skills that use it.
- The removal of the roadmap Markdown and the viewer.

## Out of scope

- Editing standards, skills, business rules, or decisions in the board.
- Usage metrics of the products; they get their own plan after the move.
- Custom fields, configurable workflows, sprints, labels, attachments, and notifications.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [PB-E06-T01](T01-define-board-architecture.md) | — | `docs/decisions/playbook-board.md` and the tasks of this epic are approved |
| [PB-E06-T02](T02-create-board-api-foundation.md) | PB-E06-T01 | `board/api/` starts, reaches its database, and is checked in CI |
| [PB-E06-T03](T03-add-accounts-and-password-sign-in.md) | PB-E06-T02 | An account signs in with a username and a password, and every other endpoint needs a session |
| [PB-E06-T04](T04-create-board-web-app.md) | PB-E06-T03 | A user signs in on the page and reaches the empty app |
| [PB-E06-T05](T05-publish-board-on-vps.md) | PB-E06-T04, Owner finishes the VPS configuration, Owner confirms the board address and the database and backup locations | The board answers over HTTPS, with a daily backup and a tested restore |
| [PB-E06-T06](T06-import-roadmap-into-database.md) | PB-E06-T02 | Every epic and task of the Markdown is in the database, with a report of what breaks a rule |
| [PB-E06-T07](T07-show-work-items-in-board.md) | PB-E06-T04, PB-E06-T06 | Home, Board, Backlog, and Item show the imported roadmap |
| [PB-E06-T08](T08-show-documents-and-projects.md) | PB-E06-T07 | Documents, brand kits, and design system versions are readable in the board |
| [PB-E06-T09](T09-move-tasks-between-columns.md) | PB-E06-T07 | A move is saved with its history, follows the rules, and never overwrites another user |
| [PB-E06-T10](T10-create-and-edit-items.md) | PB-E06-T09 | Members create and edit epics, stories, and tasks in the board |
| [PB-E06-T11](T11-add-dependencies-conditions-comments.md) | PB-E06-T10 | Item records what a task waits for and the conversation about it |
| [PB-E06-T12](T12-add-live-updates.md) | PB-E06-T11 | Open pages show the changes of other users without a reload |
| [PB-E06-T13](T13-add-administration-page.md) | PB-E06-T04, PB-E06-T06 | Administrators manage accounts, projects, and tokens without a terminal |
| [PB-E06-T14](T14-create-board-cli.md) | PB-E06-T11, PB-E06-T13 | An agent reads and changes the roadmap with its own token |
| [PB-E06-T15](T15-move-skills-to-board.md) | PB-E06-T14 | Fradelli takes a task from start to finish without editing roadmap Markdown |
| [PB-E06-T16](T16-move-roadmap-to-board.md) | PB-E06-T05, PB-E06-T08, PB-E06-T12, PB-E06-T15, Owner authorizes the freeze and the move | The board is the only place where the roadmap changes |
| [PB-E06-T17](T17-remove-roadmap-markdown.md) | PB-E06-T16, Owner confirms that the board replaced the Markdown in daily use | The playbook has no second copy of the roadmap and no unused page |

Status lives only in the project `README.md`.

## Phases

| Phase | Tasks | Ends when |
| --- | --- | --- |
| Base | T01 to T05 | A user signs in to the published board, and a backup was restored |
| Read | T06 to T08 | The board shows everything that the viewer shows and the owner kept |
| Edit | T09 to T13 | Two users change the roadmap at the same time without losing data |
| Agents | T14, T15 | A test task goes from start to finish without editing Markdown |
| Move | T16, T17 | The board is the only source, and the old files are gone |

T05 waits for the VPS. It does not hold T06 to T15, which run on the local stack.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] No epic or task file is left in `main`.
- [ ] Two users and one agent changed the roadmap in the published board.
