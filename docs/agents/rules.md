# Playbook rules

This repository holds the roadmap of every Fradelli project and the standards they share. It is public: never commit credentials, unnecessary personal identity, medical context, or personal comments.

## Language

Everything is written in English (en-US), in this repository and in every Fradelli repository: task names and descriptions, epics, documents, standards, code comments, commit messages, branch names, and pull request titles and descriptions.

The only exception is product copy shown to end users, which follows each product's localization (for example, the Portuguese and English messages of Kaizen).

## Words

- Before writing or reviewing a story or task, read the [glossary](../glossary/README.md) and the "Stories and tasks" rules of the [writing standard](../../standards/general/writing.md).
- Use the glossary word. When a needed word is missing, ask the owner before adding it to the glossary.
- Do not rewrite existing stories or tasks, or text written by a client or by the Business, to match the glossary. Suggest the change separately.

## Reading order

1. Read this file. Paths written as code are relative to the repository root unless explicitly stated otherwise.
2. Read `projects/<project>/ACTIVE.md` and only the selected task with its Inputs.
3. Open a project index (`projects/<project>/README.md`) only to plan or to change status or dependencies.

Finished tasks are evidence, not default context. A selected task that is already `DONE` is a resumption checkpoint, not an order to repeat the work: its next action names the residual work and its limits. Do not read trees recursively; locate titles and paths with `rg`.

## Projects and IDs

| Prefix | Project folder | `project` value |
| --- | --- | --- |
| `DS-` | `projects/design-system/` | `design-system` |
| `KZ-` | `projects/kaizen/` | `kaizen` |
| `SU-` | `projects/suna/` | `suna` |
| `PB-` | `projects/playbook/` | `playbook` |
| `PF-` | `projects/portfolio/` | `portfolio` |

- IDs are unique across the whole repository and carry the project prefix: `KZ-E00-T12`, `DS-E03-T01`.
- Epic folders and task files do not carry the prefix in their names: `projects/kaizen/epics/E00-repository-governance/T01-initialize-repository.md`. The prefix lives in the ID, the frontmatter, and the text.
- Migrated IDs keep their numbers: `E10-T09` becomes `KZ-E10-T09`.

## Project folder

```txt
projects/<project>/
  README.md     canonical status of epics and tasks
  ACTIVE.md     selected task and next action
  OVERVIEW.md   map by area, and the viewer map tables (optional)
  profile.json  summary, links, brand, and design system manifest for the project page
  business-rules/  approved business rules: README.md index and one file per business area (optional)
  epics/E00-<slug>/README.md
  epics/E00-<slug>/T01-<slug>.md
```

## Project profiles and brands

- Keep the logo, its meaning, its usage guide, and its artwork colors in `brands/<id>/`. Only what belongs to that brand goes there.
- Change shared colors, fonts, and components only in `fradelli/design-system`. Never copy its palette or a version of `@fradelli/ui` into a profile or a brand guide.
- In `profile.json`, name the manifest that declares the design system; the viewer reads the version from it.

## Task frontmatter

```yaml
---
id: KZ-E00-T12
epic: KZ-E00
project: kaizen                          # design-system | kaizen | suna | playbook | portfolio
repository: fradelli/nextjs-kaizen-app   # where the work happens; Inputs paths are relative to it
depends_on: [KZ-E00-T03, DS-E04-T01]     # may depend on tasks of other projects
external: [Maintainer merges the version PR]   # conditions that are not tasks; omit when empty
---
```

- Status is not in the frontmatter. It lives only in the project `README.md`.
- A task that touches two repositories is split into two tasks, one per repository, linked by `depends_on`.

## Task sections (in this order)

`Objective` · `Inputs` · `Deliverables` · `Subtasks` · `Validation` · `Acceptance criteria` · `Result`

- Write every section following the [writing standard](../../standards/general/writing.md), which also lists the only optional sections allowed (`Context`, `Decisions`, `Authorization`, `Expected behavior`, `Out of scope`, `Risks`, `Rollback`). Required sections are never renamed or removed.
- `Inputs` lists exact paths in the task `repository`, plus sections for long documents. A path in another repository is written as `owner/repo: path`, for example `fradelli/nextjs-kaizen-app: docs/README.md`. No vague references such as "all documents" or "previous result".

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

- A project may have any number of `IN_PROGRESS` tasks. The maintainer decides how many to run at once, based on the capacity to review and merge.
- Tasks in progress at the same time in one repository must not change the same files, and each one has its own branch. When two tasks would touch the same files, finish one first.
- `READY` only when every dependency is `DONE`.
- An epic status follows its tasks. An epic may be `READY` when its first task is `READY`.
- Do not start a task that is not `READY` or `IN_PROGRESS`.

## Priority

| Level | Meaning |
| --- | --- |
| `P0` | Owner priority that reorders work. It starts before any other level. |
| `P1` | Next: work already started, work that unblocks or shows `P0` work, a release that consumers wait for, or security. |
| `P2` | Planned work in the normal order. |
| `P3` | Backlog: future evolution, exploration, or nice to have, with no date. |

- Priority lives only in the `Priority` column of the project `README.md`, like status.
- Every open task has a level. A `DONE` or `CANCELLED` task shows `—`, so finishing a task also clears its priority.
- An open task never depends on an open task of a lower priority. Raising a task raises its open dependencies too.
- The owner sets the priority of a new task and every change of level.

## Project index (`projects/<project>/README.md`)

- Epics table: `ID | Status | Epic | Outcome`.
- Tasks table: `ID | Status | Priority | Task | Depends on`. The dependency column repeats `depends_on` and `external` from the frontmatter with the same text.
- The `Order` table in each epic README repeats the same dependencies.

## ACTIVE (`projects/<project>/ACTIVE.md`)

- One block of fields per active task: `Task`, `Status`, `Branch`, `Main input`, `Next action`. Blocks are separated by a blank line and come before "Resumption and parallel work".
- Every `IN_PROGRESS` task has a block. `Branch` is required when more than one block is listed.
- When no task is in progress, it records "No task selected" and the next candidate.
- The next candidate is the `READY` task with the highest priority. On a tie, it is the task that unblocks the most open tasks, then the lowest ID.
- A session resumes the block of the task it was given, or the block whose `Branch` matches its current branch.

## Changing this repository

- The local checkout of this repository stays on `main`.
- Status changes (status in the indexes, `ACTIVE.md`, and the checked items and `Result` of a finished task) are made in that checkout and stay uncommitted during the day. This keeps status independent from the code branch where the task is being built.
- Planning changes (new epics or tasks, dependencies, scope, standards) go through a pull request with an `<agent>/<ID>-<description>` branch. Build the branch in a separate worktree from `origin/main`, for example `git worktree add ../playbook-<ID> -b <agent>/<ID>-<description> origin/main`, which places it in the playbook folder of the [local workspace](../../standards/general/playbook-integration.md#local-workspace), so that uncommitted status changes stay out of the pull request.
- After a playbook pull request merges, sync the shared main checkout with `git pull --rebase --autostash` on `main`, one synchronization at a time, then remove the worktree and its local branch. The next task then reads the merged roadmap instead of waiting for the daily status commit.
- Follow the [shared roadmap workflow](workflows/update-roadmap.md) for either kind of change. Use the repository skill entry point in the current agent, or read the workflow directly when skill discovery is unavailable.

### Daily status commit

At the end of the day, one commit takes the day's status changes to `main`:

1. Run `git pull --rebase --autostash` on `main`.
2. Run `npm run roadmap:check`.
3. Stage only the status changes, with `git add -p` when a file also holds other changes.
4. Commit with the subject `status: <YYYY-MM-DD>` and a body with one line per task event, in the order they happened:

   ```txt
   status: 2026-11-28

   - KZ-E14-T01: start
   - PB-E00-T07: done
   - SU-E01-T01: next candidate
   ```

5. Push to `main`.

Commit earlier, in the same form, when another machine, a cloud session, or a pull request needs the new status. Until the commit is pushed, GitHub and cloud sessions see the previous status.

## Branches, commits, and PRs

Every repository, this one included, follows the [pull request standard](../../standards/general/pull-requests.md):

- Branch: `<agent>/<ID>-<description>`, where `<agent>` is the agent that creates the branch (`claude` or `codex`), for example `claude/KZ-E10-T09-complete-mira-adoption`.
- Commit and PR titles: `[<ID>] <type>(<scope>): <summary>`, for example `[KZ-E10-T09] feat(ui): complete the Mira adoption`.
- Jira is no longer used. Older branches and PRs (`codex/E00-...`, `claude/E00-...`, `KAN-...`) stay as history; only new work uses the prefixed IDs.

## Starting or finishing a task

1. Update the status in the project `README.md` (and in the epic, if it changes). When finishing, set the priority to `—`.
2. Update the project `ACTIVE.md`.
3. When finishing, check only proven items and fill `Result` with short evidence.
4. In the code repository, follow its own rules (Changeset in the design system, CHANGELOG in Kaizen, and so on).

## Fast track

When the owner asks for work that no task covers, ask once, before planning: plan and implement now, or only create the task? This holds in every Fradelli repository.

- **Only create the task:** the normal route. The task enters through its planning pull request, and its delivery starts after the merge, once it is `READY`.
- **Plan and implement now:** the answer approves the brief and promotes the task. Write the task and carry out the change in the same session, without waiting for the planning pull request to merge.
  - The task enters the index as `READY`, with `P1` unless the owner names another level, because its work has already started.
  - In the playbook, one branch and one pull request carry the task and the change. The body maps each acceptance criterion to its evidence.
  - In another repository, open the playbook planning pull request and the project pull request together, and link them to each other. The planning pull request merges first or at the same time.
  - The main checkout gets no `IN_PROGRESS` status or `ACTIVE.md` block while the task file exists only on its branch. After the merge, sync the main checkout and close the task with `finish-task`.
- Do not ask when a task already covers the work or the owner has already chosen.

## Standards

Shared rules live in `standards/`. The business rules of one product live in `projects/<project>/business-rules/`; any other rule that applies to one product only stays in that product's repository. How a project repository reads this playbook, where a new rule goes, and how status commits arrive from another repository are defined in the [playbook integration standard](../../standards/general/playbook-integration.md). Stack-specific rules are grouped by stack profile so that a full-stack Next.js app and a Next.js app with a separate API can share the common principles. The layout is defined in [PB-E02](../../projects/playbook/epics/E02-shared-standards/README.md).

## Validation

Run `npm run roadmap:check` before every commit, including the daily status commit on `main`. Run `npm run skill:check` when a change touches a skill, a workflow, the [delivery pipeline contract](delivery-pipeline.md), or a repository map. CI runs both, their tests (`npm test`), and `git diff --check` on every pull request and every push to `main`. They need Node.js 24 and no installed packages.

The roadmap check enforces:

- IDs unique and with the right prefix for `project`; `epic` and the file name match the ID and the epic folder.
- Every dependency exists (including across projects) and there are no cycles.
- Frontmatter, project index, and epic table carry the same dependencies.
- The seven sections are present and in order, relative links are valid, and `ACTIVE.md` lists every `IN_PROGRESS` task with the index status and, when more than one task is listed, a `Branch`.
- No `READY` task has an open dependency.
- Every open task has a priority from `P0` to `P3`, every `DONE` or `CANCELLED` task shows `—`, and no open task depends on an open task of a lower priority.
- A `Map` table in a project `OVERVIEW.md` places every epic of the project exactly once, in a phase of its `Phases` table.
- Each `projects/<project>/business-rules/` folder follows the [business rule format](../../standards/general/playbook-integration.md#writing-a-rule): a linked index, rule IDs with the project prefix, anchors, required fields, a known status, and examples; and every link to a rule anchor lands on it.
- Each `profile.json` and `brand.json` has the expected fields, each brand has its guide and preview images, and a brand guide names only its own artwork colors.
- Open tasks have at least one acceptance criterion, only allowed optional sections, and no "not recorded" placeholder. Known debt is listed in `scripts/writing-baseline.json`, which may only shrink.

Links under `docs/` are not checked, because it still holds legacy Suna documents; [PB-E00-T03](../../projects/playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md) moves their business rules to `projects/suna/business-rules/`.

## Agent coordination

- Keep task priority separate from agent assignment. Follow the maintainer's assignment and record the executing branch when starting work.
- Serialize edits to shared project indexes and ACTIVE files, even when implementation branches differ. Read the latest diff and preserve other tasks' blocks.
- Coordinate one Git synchronization or status update at a time in the shared main checkout. Do not run concurrent pull, rebase, or autostash operations there.
- Use existing session authorization for agreed actions. Ask only for missing decisions or additional authorization; do not repeat an approval already given.
- For workstation setup, read [the onboarding scope notice](../engineering/development-workstation-onboarding.md) before applying that guide. Never copy or request credential stores, tokens, local `.env` files, `.vercel`, or a user's global agent configuration.
