# Playbook integration

Defines how a project repository reads its roadmap and the shared rules from this playbook. Every project repository applies it once, and an agent working in that repository follows it.

## Section for `CLAUDE.md` and `AGENTS.md`

Copy this section unchanged into the project repository's `CLAUDE.md`, right after its opening paragraph. Replace only `<project>`, `<PREFIX>`, and `<path>` with the values in the table below. In `AGENTS.md`, copy the same section or link to the one in `CLAUDE.md`.

```markdown
## Playbook

The roadmap and the shared standards live in [`fradelli/playbook`](https://github.com/fradelli/playbook), cloned locally at `<path>`. Tasks of this repository use the `<PREFIX>-` prefix.

- Before implementing, read the playbook [`CLAUDE.md`](https://github.com/fradelli/playbook/blob/main/CLAUDE.md), then [`projects/<project>/ACTIVE.md`](https://github.com/fradelli/playbook/blob/main/projects/<project>/ACTIVE.md), then only the selected task and its Inputs.
- Follow the standards the task cites, and always the [writing](https://github.com/fradelli/playbook/blob/main/standards/general/writing.md) and [pull request](https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md) standards.
- Change roadmap tasks, status, and `ACTIVE.md` only in the playbook, following its [integration standard](https://github.com/fradelli/playbook/blob/main/standards/general/playbook-integration.md).
- Put a new rule where the integration standard's placement table says.
```

| Repository | `<project>` | `<PREFIX>` | `<path>` |
| --- | --- | --- | --- |
| `fradelli/design-system` | `design-system` | `DS` | `../../pb/playbook` |
| `fradelli/nextjs-kaizen-app` | `kaizen` | `KZ` | `../../pb/playbook` |
| `fradelli/dotnet-kaizen-api` | `kaizen` | `KZ` | `../../pb/playbook` |
| `fradelli/nextjs-suna-app` | `suna` | `SU` | `../../pb/playbook` |
| `fradelli/nestjs-suna-api` | `suna` | `SU` | `../../pb/playbook` |
| `fradelli/dotnet-suna-api` | `suna` | `SU` | `../../pb/playbook` |
| `developerlucaslima/dev-lucas-lima-web` | `portfolio` | `PF` | `../../fradelli/pb/playbook` |

The paths are relative to the main checkout of each repository in the [local workspace](#local-workspace).

## Local workspace

Every Fradelli repository is cloned under one `fradelli/` folder, in the folder of its project:

```txt
fradelli/
  ds/
    design-system/
  kz/
    nextjs-kaizen-app/
    dotnet-kaizen-api/
  pb/
    playbook/
  su/
    nextjs-suna-app/
    nestjs-suna-api/
    dotnet-suna-api/
```

| Folder | Project | Holds |
| --- | --- | --- |
| `ds/` | Design system | The main checkout and the manual worktrees of `fradelli/design-system` |
| `kz/` | Kaizen | The main checkouts and the manual worktrees of `fradelli/nextjs-kaizen-app` and `fradelli/dotnet-kaizen-api` |
| `pb/` | Playbook | The main checkout and the manual worktrees of `fradelli/playbook` |
| `su/` | Suna | The main checkouts and the manual worktrees of `fradelli/nextjs-suna-app`, `fradelli/nestjs-suna-api`, and `fradelli/dotnet-suna-api` |

- A worktree created by hand with `git worktree add` goes in the folder of its project, next to the main checkout. Never leave one directly in `fradelli/` or in a folder that is unrelated to the project. Its name is free; from `pb/playbook`, for example, `git worktree add ../playbook-<ID> -b <branch> origin/main` creates `pb/playbook-<ID>`.
- A worktree that a tool creates and manages, such as a Codex worktree in `.codex/worktrees`, stays where the tool puts it. Do not reproduce it in the workspace with a junction, a link, or a copy.
- Moving an existing worktree is the owner's decision. An agent never moves one on its own, least of all one with local changes.
- Every project folder sits at the same depth, so a project repository reaches the playbook main checkout at `../../pb/playbook`.
- The portfolio main checkout lives outside `fradelli/`, in `personal/dev-lucas-lima-web` next to it, so it reaches the playbook at `../../fradelli/pb/playbook`. Moving it into the workspace is an open owner decision.

### Local files

A local file is any file in the workspace that no repository holds, such as a log, a backup, or downloaded data.

- The workspace root holds only the project folders and `local-references.md`, the notes of the workstation that agents read.
- A local file of one project that must last, such as a branch backup or research data, goes in `_local/` inside the folder of its project, for example `kz/_local/branch-backups/`. It never goes inside a checkout, next to the checkouts, or in the workspace root.
- A temporary file of a task, such as a CI log, a downloaded fixture, or a draft, goes in the temporary folder of the session. When another session must read it, it goes in `_local/<ID>/` inside the folder of the project of the task, for example `ds/_local/DS-E02-T10/`. [Finishing the task](../../docs/agents/workflows/finish-task.md) removes it.
- Moving or deleting an existing local file is the owner's decision, as for worktrees.

## Reading order when implementing

1. The project repository's `CLAUDE.md`: repository rules, boundaries, and validation commands.
2. The playbook `CLAUDE.md` and `projects/<project>/ACTIVE.md`.
3. The selected task and only its Inputs, at the sections listed.
4. The standards the task cites, plus the writing and pull request standards.
5. The area files under `projects/<project>/business-rules/` that the task cites, when it changes product behavior.

Do not read the project index, finished tasks, or other standards unless the task needs them for planning or a status change.

## Delivery pipeline

Sessions use the Fradelli agent, which reads the current stage workflow from the playbook clone. The [contract](../../docs/agents/delivery-pipeline.md) defines the stages and [families](../../docs/agents/delivery-pipeline.md#skill-families).

- Keep native adapters in `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`. Use the playbook definitions as the format reference, but resolve the clone through the repository's Playbook section. Do not assume a sibling repository's agents are discovered automatically.
- Codex delegates directly to the agent. Do not add a dispatch-only `.agents/skills/fradelli` skill. If the host cannot select a custom agent, pass its definition to one generic subagent and report that fallback. If no delegation tool exists, report current-context execution.
- Claude may expose `/fradelli` through a minimal `.claude/skills/fradelli/SKILL.md` adapter with `context: fork`, `agent: fradelli`, and `background: false`. The adapter passes `$ARGUMENTS` without re-reading the delivery workflow. The native agent may also be invoked directly.
- Send the request, repository path, stopping point, prior decisions and authorization. Let the executing agent read task state; the caller need not investigate before delegating. Reuse stable documents within one context and load only the active skill and applicable references.
- Keep `docs/agents/repository-map.json` and ignore `.delivery/`.
- Validate with `npm run skill:check -- <repository root>` from the playbook. Legacy paired skill adapters still pass with a migration warning; partial native migration fails. Remove the Codex routing adapter when adding native definitions.

Native agent instructions for a consuming repository, placed in the Claude body or Codex `developer_instructions`:

```text
Find the playbook clone from the Playbook section in this repository's CLAUDE.md,
relative to the main worktree. Read docs/agents/workflows/fradelli.md there.
Run scripts/delivery-state.mjs from that clone with --repo set to this repository.
Use the caller's scope and decisions; load only the current stage workflow.
Report an inaccessible clone. Do not invoke the Fradelli adapter again.
```

Native Codex files use the inherited profile: `name` and `description` as double-quoted single-line strings, followed by a nonempty triple-quoted `developer_instructions` block. Use literal text without backslash escapes in this profile; use forward slashes in paths. Claude uses only `name`, `description`, and `model: inherit` in its native frontmatter. `skill:check` validates this deliberately restricted repository profile and links, not every host setting. Run a new host session to verify discovery; structural validation alone does not establish delegation.

## Where a new rule goes

| The rule applies to | Destination |
| --- | --- |
| Every Fradelli project | `standards/general/` in the playbook, through a playbook pull request |
| One stack profile | `standards/profiles/<profile>.md` in the playbook, through a playbook pull request |
| The business of one product: what the product does, allows, and refuses | `projects/<project>/business-rules/` in the playbook, through a playbook pull request, following [Business rules](#business-rules) |
| How one product repository is built: code, structure, and validation | That product repository, in its `CLAUDE.md` or `docs/` |

When a rule is found in a product repository but applies more widely, or is a business rule, move it to the playbook in its own pull request and replace the local copy with a link. Do not delete a rule before its new home exists.

## Business rules

Approved business rules of a product live in `projects/<project>/business-rules/` of the playbook. The playbook holds the approved specification; each app repository links to the revision it implements or consumes.

### Writing a rule

Start from the [index template](../../templates/BUSINESS-RULES-INDEX-TEMPLATE.md) and the [area template](../../templates/BUSINESS-RULES-AREA-TEMPLATE.md). `npm run roadmap:check` enforces the format below.

- Keep `projects/<project>/business-rules/README.md` as the product index, link it from `projects/<project>/README.md`, and link every area file from it.
- Group rules in one Markdown file per business area. `##` headings may group rules inside an area.
- Give each rule a stable ID with the project prefix, `<PREFIX>-BR-<NNN>`, such as `SU-BR-001` or `KZ-BR-001`. Never reuse or renumber an ID.
- Write each rule as a `###` heading `<ID> · <title>`, right after an explicit anchor with the ID in lowercase, such as `<a id="kz-br-001"></a>`, so links survive title edits. Link to a rule through that anchor.
- Give each rule these fields, as a bold label list, and write `None.` when a field is empty:

  | Field | Holds |
  | --- | --- |
  | `Status` | `Approved`, or `Retired` for a rule that no longer applies |
  | `Rule` | The approved behavior in one sentence |
  | `Trigger` | The action or event that applies the rule |
  | `Preconditions` | What must hold for the rule to apply |
  | `Result` | What the product does, allows, or refuses |
  | `Exceptions` | When the result differs, and what happens instead |
  | `Decision` | The date and who approved the rule, and the task or pull request when there is one |
  | `Replaced by` | Only for a retired rule: the rule ID that replaces it, or `None.` |

- Follow the fields with an examples table, `| Case | Given | When | Then |`, with at least one row. Add a row for each consequential condition and edge case.
- Keep a retired rule in place with its ID, so old app pins still resolve.
- Publish only approved behavior. List each difference between the code and a rule, or each proposed rule still waiting for the owner, in `discrepancies.md` of the same folder, as a table `| Rule | Source | Current behavior | Proposed behavior | Owner decision |`. Remove the row once the owner decides and the rule or the code follows.
- Write rules and examples in US English. Quote Brazilian Portuguese only for localized UI copy shown to users in Brazil.
- Use generic examples. The playbook is public: leave out private records, personal context, and credentials.

### Linking an app repository

- Link the app root `README.md` to the live product index.
- When the app implements the rules, also pin the implemented revision with the full SHA of a merged playbook commit: `https://github.com/fradelli/playbook/blob/<full-sha>/projects/<project>/business-rules/README.md`.
- Route other entry points, such as `CLAUDE.md` and the documentation index, to those README links instead of repeating them.
- Cite rule IDs in the tests and pull request descriptions that enforce or change a rule.
- Remove duplicate rule text from the app only after the playbook rule and the app link are verified.

### Changing a rule

1. Open the playbook pull request and the app pull request together, link them to each other, and cite the affected rule IDs.
2. Merge the playbook pull request first.
3. Update the app pin to the resulting merged SHA when the app behavior matches it.

Keep the cleanup of old rule locations until consumers switch to the new links, so historical app revisions stay traceable.

## Status changes from another repository

A session working in a project repository updates the roadmap in the local playbook clone:

1. Run `git -C <path> switch main` and `git -C <path> pull --rebase --autostash`.
2. Edit the status in `projects/<project>/README.md` and, if it changes, in the epic `README.md`; update `projects/<project>/ACTIVE.md`. When starting, add a block for the task and keep the blocks of other tasks in progress. When finishing, remove only the block of that task.
3. Run `npm run roadmap:check` in the clone.
4. Leave the changes uncommitted. The [daily status commit](../../CLAUDE.md#daily-status-commit) takes them to `main`. When the project pull request or CI needs the new status sooner, make that commit now.

Planning changes (new tasks, scope, dependencies, standards) use an `<agent>/<ID>-<description>` branch and a playbook pull request instead, built in a separate worktree from `origin/main` as the playbook `CLAUDE.md` describes. The clone itself stays on `main`, because other sessions share it and its uncommitted status changes. After a playbook pull request merges, run step 1 again so the clone reads the merged roadmap.

In the [fast track](../../docs/agents/rules.md#fast-track), the owner chose to plan and implement at once: open the playbook planning pull request and the project pull request together and link them to each other. Read the task from the planning branch until it merges, and record no status for it in the clone until then.

## Local setup

Claude Code reads files outside the project only from added directories. Add the playbook clone with `permissions.additionalDirectories` in the project's `.claude/settings.local.json`, which is personal and not versioned:

```json
{
  "permissions": {
    "additionalDirectories": ["C:/Users/<user>/Projects/fradelli/pb/playbook"]
  }
}
```

- Use the absolute path of your clone. Whether the setting accepts relative paths is an unknown; the Claude Code documentation does not state it.
- Reading files in an added directory needs no prompt; edits follow the session's permission mode.
- For a single session, `claude --add-dir <path>` or `/add-dir <path>` has the same effect.

### Codex and shared workflows

Read the playbook [shared rules](../../docs/agents/rules.md) and [roadmap workflow](../../docs/agents/workflows/update-roadmap.md) from the local clone. The playbook AGENTS.md and CLAUDE.md lead to the same rules.

Use the playbook's `.agents/skills/update-roadmap` entry point when it is available in the session. Do not assume a skill in a sibling repository is automatically discovered; read the workflow directly when it is not.

Keep the project repository and the playbook accessible under the current session's workspace permissions. Request narrowly scoped access when required by the host; do not copy Claude permission settings into Codex or disable sandboxing. Skills do not grant filesystem access.

Coordinate shared index, ACTIVE, and Git synchronization changes with other sessions before writing. Use authenticated GitHub CLI when an available connector lacks the required operation or permission.
