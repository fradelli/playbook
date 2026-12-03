# Fradelli Playbook

The playbook holds what Fradelli builds and how it is built:

- **Roadmap:** epics, tasks, status, and the active task of every project.
- **Standards:** shared architecture, organization, code, documentation, and delivery rules that apply across projects.

Business rules that belong to a single product stay in that product's repository.

This repository is public. Never commit credentials, unnecessary personal identity, medical context, or personal comments.

Everything here, and in every Fradelli repository, is written in English, except product copy shown to end users.

Rules for working here: [CLAUDE.md](CLAUDE.md).

## Projects

| Prefix | Project | Repositories | Stack profile | Roadmap | Active task |
| --- | --- | --- | --- | --- | --- |
| `DS-` | Design system | `fradelli/design-system` | Component library | [Index](projects/design-system/README.md) | [Active](projects/design-system/ACTIVE.md) |
| `KZ-` | Kaizen | `fradelli/nextjs-kaizen-app` | Next.js full-stack | [Index](projects/kaizen/README.md) | [Active](projects/kaizen/ACTIVE.md) |
| `SU-` | Suna | `fradelli/nextjs-suna-app`, `fradelli/nestjs-suna-api` | Next.js + NestJS API | [Index](projects/suna/README.md) | [Active](projects/suna/ACTIVE.md) |
| `PB-` | Playbook | `fradelli/playbook` | Documentation | [Index](projects/playbook/README.md) | [Active](projects/playbook/ACTIVE.md) |

Stack profiles are planned in [PB-E02](projects/playbook/epics/E02-shared-standards/README.md).

## Layout

```txt
CLAUDE.md        rules for this repository
templates/       epic and task templates
projects/        one folder per project: index, active task, epics, tasks
standards/       shared rules (being built, see PB-E02)
scripts/         roadmap check and viewer data, with their tests
viewer/          local roadmap viewer (npm run roadmap:view)
docs/            legacy Suna documentation, being relocated (see PB-E00-T03)
```

## Local workspace

Clone this repository next to the project repositories:

```txt
fradelli/
  playbook/
  design-system/
  kaizen/nextjs-kaizen-app/
  suna/apps/nextjs-suna-app/
  suna/apps/nestjs-suna-api/
```

Project repositories point agents to this clone for the active task and shared standards, following the [playbook integration standard](standards/general/playbook-integration.md).

## Roadmap viewer

`npm run roadmap:view` serves an interactive roadmap of every project at `http://127.0.0.1:4173/`. It reads `projects/`, `standards/`, and `templates/` from disk and redraws open pages as soon as a file or the checked-out commit changes. It needs Node.js 24 and no installed packages. Pass `-- --port <number>` to change the port. The IBM Plex Sans and Figtree fonts of the design system load from Google Fonts; offline, the page falls back to system fonts.

| What changes | What happens |
| --- | --- |
| A roadmap file, or the checked-out commit | Open pages redraw |
| A page file in `viewer/` | Open pages reload |
| `viewer/server.mjs` or `scripts/` | The server restarts on the same port, and open pages reload |
| `viewer/start.mjs`, `viewer/watch-changes.mjs`, or `package.json` | Stop the viewer with Ctrl+C and start it again |

To open the viewer from another computer in the local network, start it with the address of this computer, for example `npm run roadmap:view -- --host 192.168.0.10`, and open the address it prints. Every device in the network can then read the page, including uncommitted text; without `--host` only this computer can. On Windows, allow the port once, in PowerShell as administrator, for private networks and the local subnet only. The rule has no effect while Windows treats the network as public:

```powershell
New-NetFirewallRule -DisplayName "Fradelli roadmap viewer" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 4173 -Profile Private -RemoteAddress LocalSubnet
```

Remove it with `Remove-NetFirewallRule -DisplayName "Fradelli roadmap viewer"`.

The `Map` tab shows one project as a map: lanes are areas, columns are phases, and stations are epics. It reads the `Phases` table (`Phase | Name | Milestone`) and the `Map` table (`Epic | Area | Phase | Kind`) under the headings of the same name in `projects/<project>/OVERVIEW.md`. A `Map` table places every epic of its project exactly once, and `npm run roadmap:check` enforces it. Links come from task `depends_on`.

The viewer takes its colors, radii, spacing, font sizes, and durations from the `@fradelli/ui` tokens of one pinned [`fradelli/design-system`](https://github.com/fradelli/design-system) release, linked in `viewer/index.html` (now `v0.7.0`). Every `var(--fd-*, fallback)` in `viewer/styles.css` keeps a local value, so the page works offline. `npm run design-system:check` compares the pinned tag with the latest release and the fallbacks with the pinned tokens; the weekly [Design system check](.github/workflows/design-system-check.yml) workflow opens an issue when either is out of date. To update, change the tag in `viewer/index.html`, align the fallbacks it reports, and run the check again.

The page shows an overview with the active tasks, a wave × status matrix, a kanban, every task and epic, and the documents. A project filter limits the overview, matrix, and kanban to one project. A task waiting on another project names that project.

## Fradelli agent

Fradelli orchestrates tasks and delivery skills using [one shared workflow](docs/agents/workflows/fradelli.md). The agent selects the current stage from repository evidence, loads its skill, checks the result, and continues until an owner decision or the requested stopping point.

- Claude Code: `/fradelli PB-E03-T08` runs `.claude/agents/fradelli.md` through the forked skill entry. Include relevant decisions in the arguments when they are not recorded in the repository.
- Codex: ask "Delegate PB-E03-T08 to the Fradelli agent". `.codex/agents/fradelli.toml` is the direct entry; no dispatch-only Codex skill is loaded. Hosts without custom-agent selection use the explicit fallback in AGENTS.md. A successful subagent tool call, not a promise in chat, confirms delegation.
- Both inherit the session model and permissions. Open a new session after installing these definitions if the host has not discovered them. A definition on a task branch is available only in that checkout until merged.

Preparation skills are grouped in the [skill families](docs/agents/delivery-pipeline.md#skill-families); each uses a semantic verb-object name and loads only its current workflow. The [routing decision](docs/decisions/fradelli-skill-routing.md) records the plan and limits.

Agent formats follow the [Claude subagent documentation](https://code.claude.com/docs/en/sub-agents) and [Codex subagent documentation](https://developers.openai.com/codex/subagents). The [Claude skill entry](https://code.claude.com/docs/en/skills#run-skills-in-a-subagent) selects the named agent; stage skills retain their own procedures.

## History

This repository was `fradelli/suna-docs` (earlier `sandicts-docs`), the shared documentation of Suna. It was renamed on 2026-11-23 to become the shared playbook for every project. The Suna documents under `docs/` remain until [PB-E00-T03](projects/playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md) moves them.
