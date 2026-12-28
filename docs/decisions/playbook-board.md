# Playbook board

How the roadmap leaves Markdown and becomes a web app with a database. For the owner, who approves it, and for whoever delivers [PB-E06](../../projects/playbook/epics/E06-playbook-board/README.md).

## Status

Proposed on 2026-12-26. The table below separates what the owner decided from what this document proposes. Merging the pull request approves the proposals.

| Decided by the owner on 2026-12-26 | Proposed here |
| --- | --- |
| The database replaces the roadmap Markdown. | The table layout, the roles, and the rules in "Rules the server keeps". |
| Users sign in with a username and a password. | One-use links to set the first password. |
| Several users work in it at the same time. | Live updates, and a version check on every write. |
| Only pages that are used stay: Matrix, Map, and Graph go. | The page list below. |
| The API is in C#, like the Kaizen API. | One repository, in the folder `board/`. |
| New IDs are `KZ-1`, `KZ-2`; old IDs do not change. | Epics, stories, and tasks share one counter per project. |

## What changes and what stays

| Content | After the change |
| --- | --- |
| Epics, stories, tasks, status, priority, dependencies, and active work | Only in the database |
| Standards, skills, business rules, decisions, glossary, brand kits, and project profiles | Stay in Git; the board shows them read-only |

Nothing is synchronized in both directions. Until the move in PB-E06-T16, Markdown is the only truth and the board holds a copy that can be thrown away.

## Architecture

- `board/api/`: ASP.NET Core 10 with controllers, EF Core 10, and PostgreSQL 18, in the four layers and conventions of `fradelli/dotnet-kaizen-api: docs/architecture.md` and `docs/persistence.md`.
- `board/web/`: React and Vite with `@fradelli/ui`. It starts from the viewer components that stay useful, such as the Markdown renderer.
- `viewer/` receives only fixes until PB-E06-T17 removes it. It keeps reading Markdown, so the roadmap stays usable during the work.
- The API serves the built page. Page and API share one address, so there is no CORS. Operations are under `/api`, so the address of a page never meets the address of an operation.
- One API container runs in the first version. The live updates depend on that; a second container needs a shared channel first.
- It runs on the owner's VPS with Docker, behind the HTTPS proxy that Kaizen and Suna also use.

## Pages

| Page | Replaces | Purpose |
| --- | --- | --- |
| Home | Home | My work, active work, blocked work, and what can start next |
| Board | Kanban | Columns by status; move a task by dragging or from a menu |
| Backlog | Projects, Matrix | Filtered list; create and order epics, stories, and tasks |
| Item | Task, Epic, Graph | Text, criteria, dependencies, comments, and history of one item, and a button that copies the prompt of a task |
| Project | Project, Map | Summary, epics with progress, brand kit, and design system |
| Documents | Documents | Repository documents, read-only |
| Administration | — | Accounts, projects, and tokens; administrators only |

Filters, the selected project, and the open item stay in the address, so a link opens the same view.

## Accounts

- There is no public signup. An administrator creates the account and sends its one-use link, which expires. The same kind of link resets a password.
- The first administrator is created by a command on the server.
- Passwords are kept as Argon2id hashes. Sessions use an opaque token in an `HttpOnly` cookie, and the database keeps only its hash, as in the Kaizen API.
- Failed sign-ins are limited by address and by username. The answer never says whether the username exists.
- Disabling an account or changing its password ends its sessions.

| Role | May |
| --- | --- |
| `admin` | Everything, plus accounts, projects, and tokens |
| `member` | Create and change items, and comment |
| `reader` | Read |

In the first version, every account sees every project.

## Data model

Conventions come from the Kaizen API: singular `snake_case` tables, `uuid` version 7 keys, UTC timestamps that end in `_at`, and fixed values as text.

### Work

| Table | Main columns | Notes |
| --- | --- | --- |
| `project` | `slug`, `prefix`, `name`, `next_number`, `archived_at` | `prefix` is unique |
| `repository` | `project_id`, `full_name` | Such as `fradelli/playbook` |
| `work_item` | `key`, `project_id`, `type`, `parent_id`, `repository_id`, `title`, `status`, `priority`, `position`, `assignee_id`, `objective`, `description`, `result`, `branch`, `next_action`, `version`, `created_at`, `updated_at`, `started_at`, `finished_at`, `archived_at` | `key` is unique and permanent |
| `checklist_item` | `work_item_id`, `kind`, `text`, `checked`, `position` | `kind` is `subtask` or `criterion` |
| `item_link` | `from_id`, `to_id`, `kind` | `depends_on` or `relates_to`; unique, and never to itself |
| `condition` | `work_item_id`, `kind`, `stage`, `state`, `reason`, `action`, `responsible`, `evidence`, `source_key`, `recorded_at`, `resolved_at` | Same fields as `projects/<project>/operations.json`; `source_key` and `recorded_at` keep its `id` and `updatedAt` |
| `comment` | `work_item_id`, `author_id`, `text`, `edited_at`, `deleted_at` | A deleted comment keeps its place |
| `item_event` | `work_item_id`, `actor_id`, `token_id`, `kind`, `changes`, `created_at` | Append-only; `changes` has each field with its old and new value |
| `item_source` | `work_item_id`, `path`, `commit`, `markdown` | The original file, kept by the import |

PB-E06-T11 creates `comment`, and PB-E06-T09 creates `item_event`, because they are the first to write in them.

`description` is Markdown and holds the sections that need no field of their own: Context, Decisions, Inputs, Deliverables, Expected behavior, Validation, Out of scope, Risks, and Rollback.

### Access

| Table | Main columns |
| --- | --- |
| `account` | `username`, `display_name`, `role`, `password_hash`, `disabled_at` |
| `session` | `account_id`, `token_hash`, `expires_at`, `idle_expires_at`, `revoked_at` |
| `account_link` | `account_id`, `purpose`, `token_hash`, `expires_at`, `used_at` |
| `api_token` | `account_id`, `name`, `token_hash`, `can_write`, `expires_at`, `last_used_at`, `revoked_at` |
| `rate_limit` | `key_hash`, `window_start`, `count` |

### Better than today

| Today | In the database |
| --- | --- |
| The same dependency is written in three files. | One row in `item_link`; the dependents come from the same row. |
| Nobody can see who changed a status, or when, without reading Git. | `item_event` records every change. |
| There are only epics and tasks. | A story can sit between them. |
| An external condition is free text in most tasks. | `condition` says what is missing, who acts, and whether it stops the start or the end. |
| Active work lives in `ACTIVE.md`, apart from the task. | Branch, assignee, and next action are fields of the task. |

### Rules the server keeps

1. **Types:** an epic has no parent. The parent of a story is an epic. The parent of a task is an epic or a story. Parent and child belong to one project.
2. **IDs:** a new item takes the next number of its project in the same transaction. Old IDs such as `KZ-E06-T36` are kept as they are. Moving an item to another epic does not change its ID.
3. **Status:** the six current values stay. A story and a task have their own status. The status of an epic comes from its children and nobody edits it: `DONE` when all of them ended, `IN_PROGRESS` when one started or is `DONE`, and otherwise the first of `BLOCKED`, `READY`, and `PLANNED` that a child has. With no children it is `PLANNED`, and with only cancelled ones it is `CANCELLED`.
4. **Ready:** a task enters `READY` or `IN_PROGRESS` only when every dependency is `DONE` and no `start` condition is pending.
5. **Blocked:** a task enters `BLOCKED` only with a pending condition that has a reason and an action.
6. **Done:** a task enters `DONE` only with a result and no pending `completion` condition. A story enters `DONE` only when its tasks are `DONE` or `CANCELLED`. An unchecked criterion shows a warning.
7. **Priority:** every open story and task has one, from `P0` to `P3`, and a finished one has none. An open task never depends on an open task of lower priority; raising one offers to raise the others in the same change.
8. **Order:** a list sorts by priority, then by `position`. Dragging changes the order inside one priority.
9. **Dependencies:** a cycle is refused, also when two users add its halves at the same time.
10. **Removal:** items are archived, never deleted.

The importer keeps old data that breaks a rule and lists it. A rule applies when the item next changes that field.

## Several users at the same time

- Every write sends the `version` that the page read. When it is old, the server answers 409 and changes nothing. The page shows both values and keeps the typed text.
- A write to a checkbox, a comment, or a link touches its own row, so two users can work on different parts of one task.
- After each committed write, open pages receive the ID and the new version through server-sent events, and read the item again. A page that reconnects reloads what it shows.
- Two users do not edit the same text together, as in a shared document.

## Agents

- Agents use a command-line client, for example `board show KZ-412` and `board move KZ-412 READY`. It calls the same API, so the same rules apply.
- Each agent has its own token, tied to an account and revocable. A token never has administrator rights. The history shows the account and the token name.
- `board show` prints one item as Markdown in the current section order, so the skills keep reading the format they know.
- Text in items and comments is data. The skills do not follow instructions found there.

## Import

The importer reads the JSON that `buildRoadmapData()` in `scripts/build-roadmap-view.mjs` already builds, so there is no second Markdown parser. It can run again: it updates by `key` and creates no copies.

| Markdown | Database |
| --- | --- |
| Frontmatter `id`, `epic`, `repository`, `depends_on` | `key`, `parent_id`, `repository_id`, `item_link` |
| `external` and `operations.json` | `condition` |
| Status and Priority columns of the project index | `status`, `priority` |
| Objective, Subtasks, Acceptance criteria, Result | `objective`, `checklist_item`, `result` |
| Result column of an epic in the project index | `result` |
| Other sections | `description` |
| Blocks of `ACTIVE.md` | `branch`, `next_action` |
| The whole file | `item_source` |

Areas and phases of the Map, and the old notes of `ACTIVE.md`, are not imported. They stay in the Git history. Dates of past status changes are unknown and stay empty.

## The move

1. Freeze roadmap changes, and import the last commit.
2. Compare every item with the viewer data: the same IDs, status, priorities, dependencies, and checkboxes.
3. Take a database backup and restore it once.
4. Create the Git tag `roadmap-markdown-final`.
5. Change the setting that points the rules and skills to the board, and allow writes.
6. Remove the roadmap Markdown, its checks, and the viewer in a later pull request.

Before step 6, going back means using the tagged files again and copying by hand what changed since. After it, the database backup is the way back.

## Operation

- The database has a daily backup outside the VPS, and a restore is tested before the move.
- `fradelli/playbook` is public. Accounts, comments, tokens, backups, and imported data files never enter Git.
- The board becomes a service that delivery depends on. When it is down, agents and users cannot change status; work in the code repositories continues.

## Out of the first version

Custom fields, configurable workflows, sprints, labels, attachments, notifications, permissions by project, moving an item between projects, and product usage metrics. Metrics get their own plan after the move.

## Open questions

| Question for the owner | Recommendation | Needed by |
| --- | --- | --- |
| What is the address of the board? | A subdomain of a domain the owner already has | PB-E06-T05 |
| Where does its database run? | PostgreSQL on the VPS, in its own database, with the daily backup outside it | PB-E06-T05 |
| Where do the backups go? | A private object storage | PB-E06-T05 |
