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
| `fradelli/design-system` | `design-system` | `DS` | `../playbook` |
| `fradelli/nextjs-kaizen-app` | `kaizen` | `KZ` | `../../playbook` |
| `fradelli/nextjs-suna-app` | `suna` | `SU` | `../../../playbook` |
| `fradelli/nestjs-suna-api` | `suna` | `SU` | `../../../playbook` |

The paths assume the local workspace in the playbook [`README.md`](../../README.md#local-workspace).

## Reading order when implementing

1. The project repository's `CLAUDE.md`: product rules, boundaries, and validation commands.
2. The playbook `CLAUDE.md` and `projects/<project>/ACTIVE.md`.
3. The selected task and only its Inputs, at the sections listed.
4. The standards the task cites, plus the writing and pull request standards.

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
| One product only | That product repository, in its `CLAUDE.md` or `docs/` |

When a rule is found in a product repository but applies more widely, move it to the playbook in its own pull request and replace the local copy with a link. Do not delete a rule before its new home exists.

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
    "additionalDirectories": ["C:/Users/<user>/Projects/fradelli/playbook"]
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
