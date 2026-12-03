# Codex readiness for the playbook

This audit identifies what Codex needs to follow the same repository workflow as Claude. It supports the operational viewer work assigned to Codex on 2026-11-30; the shared rules and adapters are delivered with this plan. The Findings table records the pre-change audit.

## Findings from this checkout

| Area | Evidence | Assessment |
| --- | --- | --- |
| Agent entry point | AGENTS.md points to CLAUDE.md | Codex already receives the common repository rules; a duplicate rulebook is unnecessary |
| Roadmap procedure | CLAUDE.md requires /update-roadmap in Claude Code | The procedure is written as a product-specific requirement and needs an agent-neutral entry point |
| Skill discovery | Only .claude/skills/update-roadmap/SKILL.md is versioned | There is no repository Codex skill entry point |
| Skill content | $ARGUMENTS and Claude frontmatter in that skill | Host-specific invocation details must stay in adapters |
| Permissions | standards/general/playbook-integration.md documents only Claude additionalDirectories | Codex workspace permissions need separate guidance; a skill cannot grant filesystem access |
| Workstation guide | docs/engineering/development-workstation-onboarding.md names .codex/skills and retains legacy Jira/Sandicts steps | Scope and skill paths need review before this is used as general Fradelli onboarding |
| Mechanical checks | roadmap:check and CI are independent Node scripts | Existing validation works for both agents; no replacement is required |
| Work ownership | ACTIVE records task and branch; both agents share README and ACTIVE files | Different task branches do not isolate shared status edits |
| GitHub operations | This session previously opened PRs through authenticated gh after connector permissions failed | Document a supported CLI fallback without claiming every connector has write access |

No versioned Claude hooks or settings were found in the inspected .claude directory. Personal settings were not inspected. This audit therefore does not claim equivalence with private hooks, plugins, or global preferences.

## Delivered adjustment

AGENTS.md and CLAUDE.md now point to docs/agents/rules.md. CLAUDE.md retains section links for existing references. Both skill adapters point to docs/agents/workflows/update-roadmap.md, which is the single roadmap procedure.

The Codex adapter lives in .agents/skills/update-roadmap/SKILL.md. The Claude adapter stays in .claude/skills/update-roadmap/SKILL.md and retains its explicit invocation metadata. The integration standard documents direct reading from sibling repositories and session-specific permissions. The legacy onboarding guide has a scope notice and the current repository skill path.

The shared procedure reuses decisions already authorized, preserves owner-set priorities, separates planning from status changes, and requires evidence before completion. No global configuration, MCP service, plugin distribution, or agent telemetry was added.

## Coordination between Codex and Claude

- Follow the agent assignment of the approved delivery contract: Codex delivered the viewer sequence through PB-E03-T11, and since 2026-12-03 Claude delivers PB-E03-T12 to PB-E03-T14. Do not reinterpret P1 as an agent selector or change unrelated tasks.
- Record the actual executing branch in ACTIVE when each task starts. Do not invent an active session for planned work.
- Use isolated worktrees for implementation and planning. Main remains the shared status checkout.
- Serialize edits to project indexes and ACTIVE, even when code tasks use different files. Read the latest diff before each edit and preserve other tasks' blocks.
- Do not run simultaneous pull/rebase/autostash operations on the shared main checkout. Coordinate one status update at a time.
- Before a planning PR merges, recheck remote task IDs and dependencies. A local allocation is not a global reservation.
- Keep configured agent assignment separate from observed agent runtime state. Explicit assignments can later join operational metadata, but this audit does not add a second status source.

## Delivery and verification boundary

The maintainer authorized this preparation together with PB-E03-T07 on 2026-11-30. Static checks cover shared link resolution, skill frontmatter, roadmap data, and existing rule anchors. Actual skill discovery and invocation in fresh Claude and Codex sessions remain host smoke checks; static validation does not prove them.

A wrapper does not guarantee identical reasoning, model capabilities, permissions, tools, or behavior across agents. The target is the same process and verifiable outputs.

## Documentation basis and limits

The official [skills guide](https://learn.chatgpt.com/docs/build-skills) documents repository discovery in .agents/skills, required name and description metadata, and optional agents/openai.yaml invocation policy. It also documents explicit skill invocation and a restart if changes are not detected. These facts support the adapter recommendation; actual discovery in a new worktree still needs a host smoke check.

Checked on 2026-11-30. The bundled manual fetch failed because the sandbox could not resolve its host; the official guide was read through the web tool instead. The analysis covers the playbook checkout, not a full audit of every consuming repository or personal agent configuration.
