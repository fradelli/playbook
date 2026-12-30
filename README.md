# Fradelli Playbook

The playbook holds what Fradelli builds and how it is built:

- **Roadmap:** epics, tasks, status, and the active task of every project.
- **Standards:** shared architecture, organization, code, documentation, and delivery rules that apply across projects.
- **Business rules:** what each product does, allows, and refuses, in `projects/<project>/business-rules/`.

This repository is public. Never commit credentials, unnecessary personal identity, medical context, or personal comments.

Everything here, and in every Fradelli repository, is written in English, except product copy shown to end users.

Rules for working here: [CLAUDE.md](CLAUDE.md).

## Projects

| Prefix | Project | Repositories | Stack profile | Roadmap | Active task |
| --- | --- | --- | --- | --- | --- |
| `DS-` | Design system | `fradelli/design-system` | Component library | [Index](projects/design-system/README.md) | [Active](projects/design-system/ACTIVE.md) |
| `KZ-` | Kaizen | `fradelli/nextjs-kaizen-app` | Next.js full-stack | [Index](projects/kaizen/README.md) | [Active](projects/kaizen/ACTIVE.md) |
| `SU-` | Suna | `fradelli/nextjs-suna-app`, `fradelli/dotnet-suna-api` (planned), `fradelli/nestjs-suna-api` (until replaced) | Next.js + C# API | [Index](projects/suna/README.md) | [Active](projects/suna/ACTIVE.md) |
| `PB-` | Playbook | `fradelli/playbook` | Documentation | [Index](projects/playbook/README.md) | [Active](projects/playbook/ACTIVE.md) |
| `PF-` | Portfolio | `developerlucaslima/dev-lucas-lima-web` | Next.js front end | [Index](projects/portfolio/README.md) | [Active](projects/portfolio/ACTIVE.md) |

Stack profiles are planned in [PB-E02](projects/playbook/epics/E02-shared-standards/README.md).

## Layout

```txt
CLAUDE.md        rules for this repository
templates/       epic and task templates
projects/        one folder per project: index, active task, profile, epics, tasks
brands/          one folder per brand: guide, images, and artwork colors
standards/       shared rules (being built, see PB-E02)
scripts/         roadmap check and viewer data, with their tests
viewer/          local roadmap viewer (npm run roadmap:view)
board/           web app that replaces the roadmap Markdown, being built (see PB-E06)
docs/            agent rules and workflows, decisions, glossary, plans, and the older Suna product documents
```

## Local workspace

Clone this repository and the project repositories in the [local workspace](standards/general/playbook-integration.md#local-workspace): one folder per project under `fradelli/`, holding the main checkouts, the manual worktrees, and the local files of that project. This clone lives in `fradelli/pb/playbook`.

Project repositories point agents to this clone for the active task and shared standards, following the [playbook integration standard](standards/general/playbook-integration.md).

## Roadmap viewer

`npm run roadmap:view` serves an interactive roadmap of every project at `http://127.0.0.1:4173/`. It reads `projects/`, `brands/`, `standards/`, and `templates/` from disk and redraws open pages as soon as a file or the checked-out commit changes. Pass `-- --port <number>` to change the port. The IBM Plex Sans and Figtree fonts of the design system load from Google Fonts; offline, the page falls back to system fonts.

The page is a React app in `viewer/src/`, built with Vite and Tailwind CSS from `@fradelli/ui` components. Its packages live in `viewer/package.json` and `viewer/package-lock.json`, with exact versions, and install from the public npm registry with no token. Install them once with Node.js 24, then start the viewer:

```bash
npm ci --prefix viewer
npm run roadmap:view
```

`npm run roadmap:view` runs `vite build --watch`, which writes the page to `viewer/dist/` (ignored by Git), and the server serves it. Without the viewer packages the server still starts and the page says how to install them. `npm run roadmap:check`, `npm run skill:check`, and `npm test` never need the viewer packages.

| What changes | What happens |
| --- | --- |
| A roadmap file, or the checked-out commit | Open pages redraw |
| A page file in `viewer/src/` or `viewer/public/` | Vite rebuilds the page, and open pages reload |
| `viewer/server.mjs` or `scripts/` | The server restarts on the same port, and open pages reload |
| `viewer/package.json` or `viewer/package-lock.json` | Open pages ask for `npm ci --prefix viewer` and a restart |
| `viewer/start.mjs`, `viewer/vite.config.ts`, or `viewer/tsconfig.json` | Open pages ask you to stop the viewer with Ctrl+C and start it again |
| `viewer/watch-changes.mjs` or the root `package.json` | Stop the viewer with Ctrl+C and start it again |

To check the page code without starting the viewer, run `npm run typecheck` and `npm run build` in `viewer/`. CI runs both in the `Viewer build` job.

To open the viewer from another computer in the local network, start it with the address of this computer, for example `npm run roadmap:view -- --host 192.168.0.10`, and open the address it prints. Every device in the network can then read the page, including uncommitted text; without `--host` only this computer can. On Windows, allow the port once, in PowerShell as administrator, for private networks and the local subnet only. The rule has no effect while Windows treats the network as public:

```powershell
New-NetFirewallRule -DisplayName "Fradelli roadmap viewer" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 4173 -Profile Private -RemoteAddress LocalSubnet
```

Remove it with `Remove-NetFirewallRule -DisplayName "Fradelli roadmap viewer"`.

The `Map` tab shows one project as a map: lanes are areas, columns are phases, and stations are epics. It reads the `Phases` table (`Phase | Name | Milestone`) and the `Map` table (`Epic | Area | Phase | Kind`) under the headings of the same name in `projects/<project>/OVERVIEW.md`. A `Map` table places every epic of its project exactly once, and `npm run roadmap:check` enforces it. Links come from task `depends_on`. A station shows how far its epic has gone. A done epic shows a full ring and a center dot in the area color. An epic in progress, or with at least one done task whatever its status, shows a faint ring with an arc as long as its share of done tasks; a blocked epic shows the arc in lilac. An epic with no done task keeps a thin gray ring, and a cancelled epic a dashed one. Prerequisites, which have no area, use the color of their project. The tooltip gives the status and the share of done tasks, and the legend under the map names each shape.

Every component of the page comes from one exact [`@fradelli/ui`](https://github.com/fradelli/design-system) release (now `0.14.0`), with its tokens and Lucide icons. Only the SVG drawings of the map and the task graph, and two small rules for documents, have styles of their own, in `viewer/src/styles.css`. `npm run design-system:check` compares the version in `viewer/package.json` with the latest release on public npm; the weekly [Design system check](.github/workflows/design-system-check.yml) workflow opens an issue when the viewer is behind. Update it in its own pull request with `npm install --save-exact @fradelli/ui@<version>` in `viewer/`, then check the types, the build, and the pages.

The Dependencies tab (`#/graph`) opens a focused task graph after you choose a task. Project and epic scopes limit explicit neighborhood expansion; one step is shown initially, up to six on request. Arrows run from prerequisites to dependents. The same task panel opens from graph nodes and list links, with shareable `focus`, `task`, `project`, `epic`, `depth`, and `view=list` query values. A task panel also links directly to its graph. The list names all direct relationships, including connections outside the current view. Zoom and scroll stay in place on data refresh; a removed selection remains visible as a dismissible diagnostic. Cyclic or missing dependency data suppresses the drawing and explains the problem. Graph controls use the design system; its SVG drawing follows the existing map exception.

The home answers four questions across every project: what needs your attention, what is in progress, what to start next, and what is waiting. A task can appear in more than one section; each section shows its first five tasks in ranking order and a "Show all" action, and the page names how many different tasks appear. `scripts/roadmap-home.mjs` decides the sections and their reasons, following [the operational viewer contract](docs/decisions/roadmap-visual-map.md#2-questions-the-home-must-answer). The project, status, priority, and search filters of the home stay in the URL, so a link keeps them.

Choosing a task on the home opens its panel at the side; it does not copy or start the task. The panel says whether the task can start and why, its checkpoint in `ACTIVE.md`, its conditions, dependencies, open dependents, acceptance criteria, and where its file lives, following [the contract](docs/decisions/roadmap-visual-map.md#5-task-panel-and-graph). The chosen task stays in the URL (`?task=<ID>`), so a link or a reload opens the same panel. Escape closes it and returns focus to where it was opened. When a data update removes the task, the panel says so instead of closing. `Copy prompt` copies [the prompt built for the task](docs/decisions/roadmap-visual-map.md#6-prompt-handoff) and confirms it in a message. Browsers allow copying only from `127.0.0.1`, `localhost`, or HTTPS, so on a page opened through `--host` from another device, or when the browser denies the clipboard, the panel shows the prompt as selected text to copy by hand. Choosing or copying never changes a repository file.

The `Projects` tab shows the active tasks of each project, overall progress, each project and epic, and the lists that help decide the next step. The page also has a wave × status matrix, a kanban, every task and epic, and the documents. A project filter limits the `Projects` tab, matrix, and kanban to one project. A task waiting on another project names that project. Pointing at or focusing a task ID or a map station shows its details.

A project card opens the project page (`#/project/<project>`): its summary and links, its brand kit, and its design system. The brand kit previews the artwork on dark and light backgrounds and downloads one image or the whole kit as a ZIP, using the original archive for Solid and Aurora Padrão and building the Vivid ZIP from `brands/<id>/`. Suna opens with Solid selected and Kaizen opens with Aurora Padrão selected. Both offer Vivid in the version selector. `projects/<project>/profile.json` holds the summary, the links, the brand, and where the project declares `@fradelli/ui`. `Projects` keeps its project in the URL (`#/projects?project=<project>`).

The design system has one source, [`fradelli/design-system`](https://github.com/fradelli/design-system). The page reads each version from the manifest in the project repository on GitHub, and the palette and font sizes from the `@fradelli/ui` package that the viewer installs, so the playbook keeps no copy of either. A palette change appears after its release, when the viewer updates the package. Offline, the versions are not shown.

The Documents tab groups reference material into guides, standards, skills, agents, templates, and brands.
Skills come from the available entries in the [delivery catalog](docs/agents/delivery-pipeline.md), and each opens
its workflow and offers a copyable prompt. The Fradelli entry shows how to invoke it in Codex and Claude Code.
Project roadmap and active-task documents still open at their existing URLs.

Color marks only status, priority, keyboard focus, and project. A color swatch comes before a project name: sky for Design system, cyan for Kaizen, orange for Suna, pink for Playbook, and peach for Portfolio, hues that differ from the status colors. Blocked is lilac, and only a P0 badge is red. A new project adds its color to `PROJECT_COLOR` in `viewer/src/lib/roadmap.ts`; until then it shows a neutral swatch.

## Fradelli agent

Fradelli orchestrates tasks and delivery skills using [one shared workflow](docs/agents/workflows/fradelli.md). The agent selects the current stage from repository evidence, loads its skill, checks the result, and continues until an owner decision or the requested stopping point.

- Claude Code: `/fradelli PB-E03-T08` runs `.claude/agents/fradelli.md` through the forked skill entry. Include relevant decisions in the arguments when they are not recorded in the repository.
- Codex: ask "Delegate PB-E03-T08 to the Fradelli agent". `.codex/agents/fradelli.toml` is the direct entry; no dispatch-only Codex skill is loaded. Hosts without custom-agent selection use the explicit fallback in AGENTS.md. A successful subagent tool call, not a promise in chat, confirms delegation.
- Both inherit the session model and permissions. Open a new session after installing these definitions if the host has not discovered them. A definition on a task branch is available only in that checkout until merged.

Preparation skills are grouped in the [skill families](docs/agents/delivery-pipeline.md#skill-families); each uses a semantic verb-object name and loads only its current workflow. The [routing decision](docs/decisions/fradelli-skill-routing.md) records the plan and limits.

Agent formats follow the [Claude subagent documentation](https://code.claude.com/docs/en/sub-agents) and [Codex subagent documentation](https://developers.openai.com/codex/subagents). The [Claude skill entry](https://code.claude.com/docs/en/skills#run-skills-in-a-subagent) selects the named agent; stage skills retain their own procedures.

## History

This repository was `fradelli/suna-docs` (earlier `sandicts-docs`), the shared documentation of Suna. It was renamed on 2026-11-23 to become the shared playbook for every project. The Suna business rules moved to [their project](projects/suna/business-rules/README.md); the other Suna documents, still named `sandicts-*`, remain in `docs/`.
