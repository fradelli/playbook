# Board

The web app that replaces the roadmap Markdown. The [decision document](../docs/decisions/playbook-board.md) has its architecture, data model, and rules, and [PB-E06](../projects/playbook/epics/E06-playbook-board/README.md) has its tasks.

Today it has accounts, the sign-in, the list of accounts for administrators, and a command that copies the roadmap to the database, and the pages that show it: Work shows the epics, stories, and tasks as what to do now, as a board, as a list, or as a map, and Item shows one of them. A member changes the status, priority, order, and details of a story or a task, and the item keeps the history. No page creates an item yet. The roadmap still lives in Markdown, and the copy can be thrown away.

## Requirements

- .NET SDK 10, at the version of [`global.json`](api/global.json)
- Node.js 24, for the pages
- Docker, for the local PostgreSQL, the integration tests, and the browser tests

## Run

In `board/`:

```shell
docker compose up --detach --wait
```

In `board/web/`, build the pages. The API serves them.

```shell
npm ci
npm run build
```

In `board/api/`:

```shell
dotnet run --project src/Board.Api -- migrate
dotnet run --project src/Board.Api -- create-admin
dotnet run --project src/Board.Api
```

`create-admin` asks for a username and prints the link that sets its password. [Accounts and sign-in](docs/authentication.md) explains it, the roles, and the limits.

| Local service | Address |
| --- | --- |
| Pages, and the API under `/api` | `http://localhost:5090` |
| Contract, only in development | `http://localhost:5090/openapi/board-api.json` |
| PostgreSQL | `127.0.0.1:5437` |

To see a change in a page at once, run `npm run dev` in `board/web/` next to the API, and open `http://localhost:5173`. A link that sets a password still opens port 5090.

The ports differ from the ones of the Kaizen and Suna projects. Do not write `localhost` in a connection string: on Windows it tries IPv6 first and takes about two seconds to connect.

## Import the roadmap

At the repository root, write the roadmap to a file. Git ignores `board/data/`.

```shell
node scripts/export-roadmap.mjs board/data/roadmap.json
```

In `board/api/`, try the import, and then save it. The path is relative to `src/Board.Api`.

```shell
dotnet run --project src/Board.Api -- import-roadmap ../../../data/roadmap.json --trial
dotnet run --project src/Board.Api -- import-roadmap ../../../data/roadmap.json
```

The command reads the database again before it saves, and prints a report. With any difference, it saves nothing and exits with code 1.

- **Another import:** it updates by `key` and creates no copy. It overwrites what changed in the board, and archives an imported item that left the roadmap.
- **Data that breaks a rule:** the report lists it, and the import keeps it as it is.
- **Map:** the phases of a project, and the area and phase of an epic, come from `OVERVIEW.md` as it says them. `ProjectMap` moves each prerequisite to the earliest phase that waits for it when a page reads the map.
- **Checkboxes:** only the ones in Subtasks and in the criteria become `checklist_item`. The ones in other sections stay in the text of `description`.

## Changes to an item

- **Rules:** `ChangeWorkItem` applies the [rules of the decision](../docs/decisions/playbook-board.md#rules-the-server-keeps). A refusal answers 422 with the code of the rule, and `itemKeys` names the items that cause it.
- **Place:** the order operation also takes a status and a priority, for a drop in another column. Everything changes or nothing does.
- **Versions:** each write sends the version that the page read. An old one receives 409 and changes nothing.
- **One at a time:** changes and the import wait for each other, so a rule can trust the other items that it read. Reads do not wait.
- **History:** each change adds rows to `item_event`. The running API may add and read them, and never edit or delete them.

## Validate

In `board/api/`:

```shell
dotnet restore Board.slnx --locked-mode
dotnet format Board.slnx --no-restore --verify-no-changes
dotnet build Board.slnx --no-restore
dotnet test --solution Board.slnx --no-build
```

In `board/web/`:

```shell
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

`test:e2e` needs both builds, and it starts the API with a database of its own on ports 5091 and 5438. `npx playwright install chromium` downloads its browser once. To use an installed one instead, set `E2E_BROWSER` to `msedge` or `chrome`.

After a change to an endpoint, generate the contract again, run `npm run api:generate` in `board/web/`, and commit both files. The path is relative to `src/Board.Api`.

```shell
dotnet run --project src/Board.Api --no-launch-profile -- generate-openapi ../../openapi/board-api.json
```

After a change to a package, run `dotnet restore Board.slnx` and commit the `packages.lock.json` files.

## Structure of the API

A dependency points only to a project lower in this table. `ArchitectureTests` checks it.

| Project | Holds |
| --- | --- |
| `Board.Api` | Controllers, HTTP errors, OpenAPI, and composition |
| `Board.Infrastructure` | Database and external services |
| `Board.Application` | Use cases, their errors, and the ports they need |
| `Board.Domain` | Entities and rules without input or output |

The layers, errors, and naming follow the [architecture](https://github.com/fradelli/dotnet-kaizen-api/blob/develop/docs/architecture.md) and [persistence](https://github.com/fradelli/dotnet-kaizen-api/blob/develop/docs/persistence.md) documents of the Kaizen API. Here, everything lives in the `board` schema.

Operations are under `/api`, and the health checks under `/health`. Every other address belongs to the pages: a path without a file extension receives `index.html`.

Every request that can change state needs an `Origin` header equal to `App__Origin`. Otherwise the API answers 403 with `origin_not_allowed`.

## Structure of the pages

`board/web/src/` follows the [component rules](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/architecture/TARGET-ARCHITECTURE.md) of Kaizen. ESLint checks the imports of this table.

| Folder | Holds | May import |
| --- | --- | --- |
| `app/` | Routes, pages, and the layout. It joins the features | Everything below |
| `features/<subject>/` | The blocks and rules of one subject, such as the session | `components/shared/` and `api/`, never another feature |
| `components/shared/` | Blocks that know no subject | Only packages |
| `api/` | One function for each operation, and the errors | The generated client, which no other folder may import |

- Each component has a folder with its name. Its schema, constants, and pure functions stay next to it.
- Before creating a block, look in `components/shared/` and in the [design system](https://github.com/fradelli/design-system).
- A new page enters the routes in `app/app.tsx` and the list in `app/app-layout/app-layout.constants.ts`, with the role that it needs.
- The content policy blocks inline scripts and styles and other origins, so fonts come from packages. It accepts three exact styles of `@dnd-kit/dom` and one of `@base-ui/react`, which `Select` uses; after an update of a package, compare `DragStyles` and `SelectStyle` in `WebAppSetup.cs` with it.

| Need | Component | Example |
| --- | --- | --- |
| Text input with label and error | `text-field` | Sign-in |
| Text of several lines with label and error | `textarea-field` | Item |
| Lists whose cards a person drags to a place | `sortable` | Work, Board view |
| Page with nothing to show, or an error | `page-message` | Item |
| Filter of a page | `filter-field`, in `features/work/work-filters/` | Work |
| Choice in an item or a confirmation. The item also opens in a panel, and the list of `Select` would open behind it | `select-field` | Item |
| Text of an item, with lists, tables, and links | `markdown` | Item |
| Page without a session | `public-page` | Sign-in |

A new project gets its color in `PROJECT_COLOR` and `PROJECT_LINE_COLOR`, in `src/features/work/work.constants.ts`: a category color of `@fradelli/ui` that no other project uses, and not red, which is the color of the priorities. Until then its tag is neutral.

## Database

| Role | Used by | May |
| --- | --- | --- |
| `board_migration` | The `migrate` command | Own the `board` schema and its tables |
| `board_runtime` | The running API | Read and write rows, and only read the migration history |

[`setup-roles.sql`](api/database/setup-roles.sql) creates both roles and the empty schema. Docker Compose runs it when it creates the local database.

Starting the API applies no database migration. To add one:

```shell
dotnet tool restore
dotnet ef migrations add <Name> --project src/Board.Infrastructure --startup-project src/Board.Api --output-dir Persistence/Migrations
```

Never edit a migration that is already in `main`; add another one.

## Configuration

The API stops at startup when a variable is wrong. The message names the variable and not its value.

| Variable | Required | Meaning |
| --- | --- | --- |
| `App__Origin` | Yes | Address of the page, such as `https://board.example.com` |
| `Access__RateLimitSecret` | Yes | At least 32 random characters. It hides the addresses in the limit counters |
| `Access__Limits__…` | No | The [limits](docs/authentication.md#limits) of sign-in and link use |
| `Database__ConnectionString` | Yes | Connection of `board_runtime` |
| `Database__MigrationConnectionString` | Only by `migrate` | Connection of `board_migration`. Do not give it to the running API |
| `ASPNETCORE_WEBROOT` | No | Folder with the built pages. Without it, `wwwroot` next to the API |
| `Proxy__TrustedNetworks__0`, `__1`, … | No | Networks of the proxy. Without one, the API ignores `X-Forwarded-*` |

The passwords and the secret in `compose.yaml` and `appsettings.Development.json` work only in the local container.
