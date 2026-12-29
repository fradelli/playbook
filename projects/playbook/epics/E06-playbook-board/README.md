# PB-E06 — Playbook board

## Expected outcome

Several users and agents plan and follow every Fradelli project in one web app, and the roadmap lives in its database instead of Markdown.

## Decisions

- 2026-12-26, owner: the database replaces the roadmap Markdown.
- 2026-12-26, owner: the API is in C#, like the Kaizen API.
- 2026-12-28, owner: two views of the same data are one page. Work replaces Home, Board, and Backlog, and Library replaces Project and Documents.
- 2026-12-28, owner: the Matrix is removed, the Map becomes a view of Work, and the Graph becomes part of an item. This replaces the decision of 2026-12-26.
- 2026-12-28, owner: epics and tasks are reorganized project by project, and every item gets an ID such as `KZ-1`. The old ID still finds it. This replaces the decision of 2026-12-26.

The [decision document](../../../../docs/decisions/playbook-board.md) has the architecture, the data model, and the open questions.

## Scope

- The API, the database, and the web app, with accounts and roles.
- The import of the current roadmap, its reorganization, and the move to the board.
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
| [PB-E06-T07](T07-show-work-items-in-board.md) | PB-E06-T04, PB-E06-T06 | Work lists the imported roadmap with filters, and opens each item |
| [PB-E06-T08](T08-show-documents-and-projects.md) | PB-E06-T07 | Library shows the documents, rules, and brand kit of each project |
| [PB-E06-T09](T09-move-tasks-between-columns.md) | PB-E06-T18 | A move is saved with its history, follows the rules, and never overwrites another user |
| [PB-E06-T10](T10-create-and-edit-items.md) | PB-E06-T09, PB-E06-T19 | Members create and edit epics, stories, and tasks in the board |
| [PB-E06-T11](T11-add-dependencies-conditions-comments.md) | PB-E06-T10 | Item records what a task waits for and the conversation about it |
| [PB-E06-T12](T12-add-live-updates.md) | PB-E06-T11 | Open pages show the changes of other users without a reload |
| [PB-E06-T13](T13-add-administration-page.md) | PB-E06-T04, PB-E06-T06 | Administrators manage accounts, projects, and tokens without a terminal |
| [PB-E06-T14](T14-create-board-cli.md) | PB-E06-T11, PB-E06-T13 | An agent reads and changes the roadmap with its own token |
| [PB-E06-T15](T15-move-skills-to-board.md) | PB-E06-T14 | Fradelli takes a task from start to finish without editing roadmap Markdown |
| [PB-E06-T16](T16-move-roadmap-to-board.md) | PB-E06-T05, PB-E06-T08, PB-E06-T12, PB-E06-T15, PB-E06-T21, PB-E06-T22, PB-E06-T23, PB-E06-T24, PB-E06-T25, Owner authorizes the freeze and the move | The board is the only place where the roadmap changes |
| [PB-E06-T17](T17-remove-roadmap-markdown.md) | PB-E06-T16, Owner confirms that the board replaced the Markdown in daily use | The playbook has no second copy of the roadmap and no unused page |
| [PB-E06-T18](T18-add-now-and-board-views.md) | PB-E06-T07 | Now says what to do next, and Board shows each task in its column |
| [PB-E06-T19](T19-add-map-view.md) | PB-E06-T18 | The Map of a project is a view of Work, with its phases in the database |
| [PB-E06-T20](T20-add-former-ids-and-conversion-files.md) | PB-E06-T07 | The import applies new IDs and places, and an old ID still opens its item |
| [PB-E06-T21](T21-define-suna-reorganization.md) | PB-E06-T20 | The owner approved the new organization of Suna |
| [PB-E06-T22](T22-define-kaizen-reorganization.md) | PB-E06-T21 | The owner approved the new organization of Kaizen |
| [PB-E06-T23](T23-define-design-system-reorganization.md) | PB-E06-T21 | The owner approved the new organization of the design system |
| [PB-E06-T24](T24-define-playbook-reorganization.md) | PB-E06-T21 | The owner approved the new organization of the playbook |
| [PB-E06-T25](T25-define-portfolio-reorganization.md) | PB-E06-T21 | The owner approved the new organization of the portfolio |
| [PB-E06-T26](T26-use-design-system-components.md) | PB-E06-T09 | The pages use the design system wherever it has the component |

Status lives only in the project `README.md`.

## Phases

| Phase | Tasks | Ends when |
| --- | --- | --- |
| Base | T01 to T05 | A user signs in to the published board, and a backup was restored |
| Read | T06 to T08, T18, T19, T26 | The board shows everything that the viewer shows and the owner kept |
| Edit | T09 to T13 | Two users change the roadmap at the same time without losing data |
| Reorganize | T20 to T25 | The owner approved the new epics, stories, and tasks of every project |
| Agents | T14, T15 | A test task goes from start to finish without editing Markdown |
| Move | T16, T17 | The board is the only source, and the old files are gone |

T05 waits for the VPS. It does not hold T06 to T15 or T18 to T26, which run on the local stack.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] No epic or task file is left in `main`.
- [ ] Two users and one agent changed the roadmap in the published board.
