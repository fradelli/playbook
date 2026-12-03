# Fradelli routing and preparation skills

This decision records the owner's 2026-12-03 request to reduce unnecessary agent context and implement reusable preparation skills from public references.

## Plan

1. Make native Fradelli definitions the primary agent entry. Remove the Codex skill that only dispatches to that agent; retain a minimal Claude slash-command adapter.
2. Keep one shared workflow per skill. Load the selected stage only, and read supporting references when their trigger applies. Do not preload every workflow into an agent.
3. Use verb-object names in kebab-case. Group by purpose in the catalog, without changing host discovery paths or adding category prefixes to every name.
4. Implement preparation and feedback first: `clarify-decisions`, `define-rules`, `write-brief`, `plan-task`, `refine-task`, and `review-delivery`.
5. Extend structural checks for the native agent and command adapter; verify the workflows with realistic requests as well as automated checks.

## Ownership

PB-E05-T03 delivers the preparation skills and helpers. The routing correction follows PB-E05-T09. Existing implementation, testing, and PR-review skill tasks retain their scope and dependencies. This delivery does not mark those planned skills available.

## Routing

Codex delegates directly to the custom agent when the host exposes named-agent selection. If the host only supports generic subagents, give one fresh subagent the native definition and the compact handoff. State that fallback. If delegation is unavailable, report that limitation and run the same workflow in the current context without claiming isolation.

Claude supports a native agent and a slash command. The slash command is a small adapter, not a second orchestrator. An agent already running as Fradelli reads the shared workflow directly and never launches itself again.

The caller sends the task or idea, repository path, requested stopping point, decisions and authorization not recorded on disk. It does not investigate the delivery first. The executing Fradelli reads task evidence once and uses stage skills in its own context. A separate worker is useful for an independent review or a bounded investigation, not automatically for every stage.

## Skills and families

| Family | Skills | Output |
| --- | --- | --- |
| Discovery | `clarify-decisions`, `define-rules`, `write-brief` | Resolved choices, rules with examples, approved scope |
| Task preparation | `plan-task`, `refine-task` | A task or a classified gap report |
| Delivery feedback | `review-delivery` | Evidence-backed improvement proposals |

`clarify-decisions` adapts the reusable interview behind `grill-me`; importing both wrappers would add another routing hop. `define-rules` uses domain modeling to distinguish concepts, decisions, and examples. `write-brief` and `plan-task` adapt specification and task slicing. `review-delivery` adapts retrospective analysis. Sources and license are in [the attribution record](../agents/references/skill-sources.md).

## Limits and verification

The roadmap remains authoritative. An unresolved rule is a refinement problem even when a branch already exists; Git state alone does not establish readiness. Rules work is conditional, not a mandatory interview for an already specified change.

Do not equate fewer files or words with measured token savings. Record word counts for startup material and inspect duplicated reads; measure actual usage only when the host exposes it. Structural and behavioral tests do not prove that a fresh Claude or Codex session discovers native definitions. Report those checks separately.

Native formats: [Codex agents](https://developers.openai.com/codex/subagents), [Claude agents](https://code.claude.com/docs/en/sub-agents), and [Claude forked skills](https://code.claude.com/docs/en/skills#run-skills-in-a-subagent).
