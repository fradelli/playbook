# Playbook operational dashboard and agent coordination implementation brief

> Historical audit and initial recommendations. The [operational viewer contract](roadmap-visual-map.md) supersedes implementation choices here, including prototype comparisons, prompt language, and the delivery sequence. Follow that contract for implementation.

Prepared for the Codex implementation session on 2026-11-30. Repository: `fradelli/playbook`.

Make the Playbook the place where the maintainer can understand current work, choose the next task, identify what needs intervention, and hand a task to a coding harness. Preserve the existing roadmap and standards. Build on the current implementation and registered tasks before introducing another tracker or an execution service.

This is a portable implementation brief, not a replacement for repository instructions or a registered roadmap task. It consolidates the discussion, a fresh source inspection, recommendations, and unresolved choices. The user requested this handoff for implementation with questions where necessary; they have not selected a final mockup, approved a tracker migration, or selected an orchestration vendor.

## 1. Start here

1. Read the current `AGENTS.md`, `CLAUDE.md`, `projects/playbook/ACTIVE.md`, and this brief.
2. Reconcile the baseline below with the current checkout. Inspect the relevant source and task files, Git status, branch, worktrees, and changes made by other sessions. Do not assume this snapshot is still current.
3. Read PB-E03-T07 and PB-E03-T08 before proposing new UI work. Reuse them and register only genuinely missing implementation tasks.
4. Produce a concise delta: already implemented, still missing, changed since this brief, and decisions that affect the next deliverable.
5. Continue fact-finding and reversible preparation autonomously. Ask only questions that affect scope, ownership of data, priorities, design selection, or integration behavior and cannot be answered from current evidence. Bundle independent questions and recommend an answer.
6. Follow the current repository workflow for planning and status changes. Explain a required confirmation by naming its exact rule; do not invent an extra approval process.
7. Implement in independently reviewable slices after the relevant decisions and task registration. Verify behavior and record evidence rather than marking work done from implementation alone.

Do not treat this document as an instruction to begin every listed stage immediately. The initial implementation target is reliable task selection, operational clarity, and prompt handoff. Full agent control is a later capability with a separate decision boundary.

## 2. User intent and priority of outcomes

The user wants one place for the tasks of all Fradelli projects and, eventually, control over agents and models. Their immediate pain is the difficulty of reading what is happening and moving from a task in the viewer to execution in a harness.

The viewer must answer:

1. What am I working on now?
2. Which work is actually executing, and which work is only marked in progress?
3. What should I do next, and why?
4. What is blocked or waiting, why, and who can resolve it?
5. What does finishing this task enable?
6. What requires my decision, review, merge, or manual validation?
7. How do I start or resume the selected task without assembling a prompt manually?
8. Eventually, which harness and model are doing the work, and how do I inspect or control that execution?

Success is less time reconstructing context and fewer ambiguous handoffs. Counts of completed tasks and a large graph are supporting views, not proof that these questions are answered.

## 3. Evidence and current implementation

The source was reread during preparation of this handoff. A fresh `node scripts/roadmap-check.mjs` passed for 228 tasks. A fresh data build returned 28 epics, 21 indexed documents, and the status counts below. The full suite passed 88 tests earlier in this conversation; it was not rerun for this document-only handoff. The earlier browser inspection covered the overview and a blocked-task page. No product or roadmap files were edited while preparing this document.

Git status could not be established during this handoff inspection: the Git command returned “this operation must be run in a work tree” in the current execution environment. Therefore this brief does not claim a clean checkout, an exact baseline commit, or parity with remote. Check those in the implementation session. The file snapshot may include uncommitted work.

| Status | Tasks |
| --- | ---: |
| PLANNED | 87 |
| READY | 30 |
| IN_PROGRESS | 3 |
| BLOCKED | 2 |
| DONE | 100 |
| CANCELLED | 6 |

### 3.1 Preserve and extend these capabilities

| Existing capability | Source | Direction |
| --- | --- | --- |
| Central roadmap for design-system, Kaizen, Suna, and Playbook | `projects/*/README.md`, task frontmatter, `CLAUDE.md` | Preserve IDs, source ownership, and cross-project dependencies |
| Status and priority canonical in project indexes | `CLAUDE.md`, `scripts/roadmap-check.mjs` | Do not add a second writable copy |
| Active task checkpoints and next actions | `projects/*/ACTIVE.md`, `parseActive` in `scripts/build-roadmap-view.mjs` | Surface them clearly; distinguish checkpoints from execution telemetry |
| Dependency validation, cycle detection, writing checks | `scripts/roadmap-check.mjs` and its tests | Extend rather than replace |
| Generated task data, pending dependencies, dependents, waves, counts | `scripts/build-roadmap-view.mjs` | Reuse and resolve semantic inconsistencies |
| Overview, matrix, Kanban, epic map, task details, documents, search | `viewer/app.js`, `viewer/index.html` | Reorganize navigation and add operational summaries |
| SVG epic map by area and phase | `viewer/map.js`, `scripts/roadmap-map.mjs`, project `OVERVIEW.md` | Preserve strategic view; add task-level graph separately |
| File updates over SSE, page reloads, server restarts, LAN option | `viewer/server.mjs`, `viewer/start.mjs`, `viewer/watch-changes.mjs`, `viewer/live.js` | Preserve behavior and regression coverage |
| Design system tokens and Lucide icons | `viewer/index.html`, `viewer/styles.css`, `viewer/icons.js` | Follow existing design system decisions |
| Markdown rendering and document routes | `viewer/markdown.js`, `viewer/app.js` | Preserve links, anchors, escaping, and navigation |
| Copy ID and editor link | `taskPage` and click handler in `viewer/app.js` | Extend to contextual prompt handoff |
| Task and epic templates, writing and integration standards | `templates/`, `standards/general/` | Add operational contracts without rewriting all documentation |

### 3.2 Important registered work

**PB-E03-T06** is `IN_PROGRESS`. Its checkpoint says PRs #52 and #54 are merged and a second-computer LAN verification remains. Do not repeat the implementation or close it without that evidence.

**PB-E03-T07** is `READY`, priority P2. Its file is `projects/playbook/epics/E03-roadmap-viewer/T07-design-visual-map-for-developers.md`. It already requires at least two mockups using real tasks, a design decision, and registration of implementation tasks. The intended decision file is `docs/decisions/roadmap-visual-map.md`, with mockups under `docs/decisions/roadmap-visual-map/`. The design has not been approved. This brief supplies expanded inputs; it does not complete that task.

**PB-E03-T08** is `PLANNED`, priority P3, dependent on PB-E03-T07 and DS-E01-T06. Its file is `projects/playbook/epics/E03-roadmap-viewer/T08-use-design-system-components.md`. Its recorded decisions already authorize a React rewrite and use of `@fradelli/ui` components, exact package versions, and installation without a token. Vite is a proposal in the task, rather than an independently confirmed architectural decision. React 19 and Tailwind CSS 4 are described as requirements of the current design system package; verify against the package selected at implementation time.

PB-E03-T08 excludes new pages, which belong to the implementation tasks arising from T07. Coordinate their sequence; do not silently expand T08 into the entire product redesign. Its SVG map drawing is explicitly outside the design system component requirement.

**DS-E01-T06** is the package-access dependency. Locate and inspect `projects/design-system/epics/E01-package-contract/T06-install-without-token.md` and its current index row when scheduling the React migration. Work in another repository remains a separate task.

**PB-E04** already delivered priority levels and their display. Extend its behavior through new scoped work rather than recreating priority support.

The current PB-E03 epic excludes changing status from the page and publishing the page. Copying prompts fits a read-only viewer. Direct start/stop commands or status editing require an explicit new scope and execution design.

### 3.3 Verified gaps

| Gap | Evidence | Required response |
| --- | --- | --- |
| Next work appears below a large catalog | `overviewPage` renders active blocks, metrics, projects, and all epics before “To decide the next step” | Put intervention and next actions above catalog content |
| Blocked rows omit the reason | The “Blocked” group supplies an empty description | Show a reason, next action, and owner when recorded; expose missing data |
| Active section mixes work and empty projects | All parsed ACTIVE blocks are rendered, including “No task selected” | Show actual active tasks in work area; move candidates elsewhere |
| Readiness ordering differs from next-candidate rule | `byPriority` sorts priority then ID; `CLAUDE.md` adds number of open tasks unblocked before ID | Use a shared recommendation function with an explicit tie-break policy |
| Cancelled dependencies have contradictory meanings | Generator treats DONE and CANCELLED as satisfied; validator requires DONE for READY | Align to current DONE-only rule unless maintainer changes the policy |
| External conditions have no resolved state or stage | `canStart` ignores `external`; entries are text strings | Model whether a condition gates start or completion, and whether it is satisfied |
| Parallelism is overstated | Matrix text says tasks in the same wave can run in parallel | Explain that dependency independence does not establish file/resource compatibility |
| “Live” is not agent activity | Timestamp comes from `generatedAt`; SSE watches files | Distinguish data refresh, source freshness, and execution activity |
| Prompt handoff is absent | Task actions only offer editor and Copy ID | Generate intent-aware prompts and provide copy fallback |
| Objective is not a dedicated data field | Generator includes full Markdown but no extracted objective summary | Extract deterministic summary from the existing Objective section |
| Decision documents are absent from catalog | `documentRoots` excludes `docs/`; server watch roots also exclude it | Index/watch a selected Playbook-owned documentation scope |
| No session control model | Server serves assets, data, and file-change events | Add execution adapters only in a separately scoped stage |

`unblocks` currently lists direct dependents, including finished tasks and tasks that still have other prerequisites. Do not label this count “tasks ready after completion” without calculating that result. Distinguish open direct dependents, immediate releases, and transitive impact.

## 4. Concrete situations the product must explain

These are examples from recorded local task/checkpoint text, not independently verified PR or runtime states. Refresh them before using them as current operational facts.

| Task | Recorded situation | What the interface should explain |
| --- | --- | --- |
| PB-E03-T06 | IN_PROGRESS, implementation integrated, LAN verification pending | A validation action remains; a running agent is not established |
| KZ-E13-T01 | IN_PROGRESS, checkpoint asks for PR integration and icon checks | Integration and validation are next; show evidence links when known |
| KZ-E11-T03 | IN_PROGRESS, approved gesture prototype needs persistence integration | Implementation work remains; runtime state is unknown without an adapter |
| KZ-E06-T14 | BLOCKED, physical phone keyboard/safe-area test remains | The blocker is manual validation, not an unfinished dependency task |
| PB-E00-T03 | BLOCKED, owner must decide the destination of Suna business rules | Decision required, its question, and who can answer it |
| DS-E04-T03 | READY with an external version-PR merge condition | Explain the condition and its stage; do not claim unconditional autonomous execution |
| SU-E01-T01 and SU-E00-T01 | ACTIVE notes describe a governance prerequisite before opening a frontend PR | Represent the relevant completion gate; do not indiscriminately turn it into a start dependency |

Do not assign a responsible person, resolution time, PR status, or model from inference. A recorded proposal may be shown as a proposal until confirmed.

## 5. Recommended product design

### 5.1 Compare two options under PB-E03-T07

**Option A, recommended:** an operational home with “Needs you”, “In progress”, “Next recommended”, and “Waiting”, plus a task graph opened for a selected task or workstream. This minimizes scanning and works as a list on narrow screens.

**Option B:** a graph-first workspace with a persistent intervention strip, project filters, and a detail panel. This emphasizes dependencies and matches the reference screenshots, but needs careful filtering to remain readable.

Use the same real task set for both mockups. Present at 1440 px and 390 px as T07 requires. Validate 320 px as part of implementation and T08. Ask the maintainer to choose the primary experience after showing both. Keep graph exploration available in either option.

### 5.2 Operational home

Recommended order:

1. Needs you: decisions, reviews, validation requests, and actionable failures.
2. In progress: actual active tasks, with checkpoints and available execution signals.
3. Next recommended: a short ranked list with objective, eligibility, and ranking reason. Default suggestion: three to five tasks with a “Show all” action.
4. Waiting: dependencies and external conditions, with resolution actions.
5. Recent activity: real recorded changes, once an activity source exists.

Projects, complete backlog, strategic epic map, and documents remain accessible. Preserve existing routes or provide documented redirects; do not remove matrix/Kanban functionality solely to reduce tab count. Do not promote total completion percentage as an estimate of remaining effort.

Do not fabricate a past activity feed from timestamps in prose. An initial version may omit that area or show “Activity history is not recorded yet.” Distinguish session-local change observations from durable history.

### 5.3 Task card and detail panel

A card displays title, ID, project, priority, work status, objective or next action, and a concise reason when waiting. Use text and icons as well as color. Avoid squeezing full branch names and document paths into the primary scan area.

Selecting a card opens its details without copying anything. A clearly labeled button copies the appropriate prompt in one click. The detail panel contains:

- What this task delivers, from its Objective.
- Current checkpoint and next action.
- Why it can start or why it cannot advance.
- Pending prerequisites and external gates, with evidence.
- Open dependents and actual immediate releases, distinguished.
- Repository, branch/worktree, PR, and session links when available.
- Full original task document as secondary detail.

Use “Resume” for an existing attempt rather than implying that implementation starts over. A DONE task offers evidence review, not a new implementation command.

### 5.4 Task graph

Use a left-to-right dependency layout as the initial proposal: prerequisite on the left, dependent on the right, with an explicit arrow legend. The dark reference demonstrates task-level connections and project navigation. The light reference demonstrates branches, joins, and independent availability/status labels. The second screenshot's product provenance is not independently established; use it as a visual reference, not proof of a Roadmapped feature.

Requirements:

- Build edges from the canonical dependency data, never a second manually maintained graph.
- Show a focused subset by default: selected task, prerequisites, and nearby open dependents. Do not render every task as the default view.
- Keep cross-project prerequisite nodes visible when filtering a project, clearly marked as external to the filter.
- Collapse completed branches unless needed to explain a path; allow expansion and disclose hidden counts.
- Preserve selection, keyboard focus, and viewport across live data refreshes when the selected task still exists.
- Support zoom, pan, fit selection, search, and keyboard-accessible task selection; provide a list equivalent on mobile and for assistive technologies.
- Make edge direction and status understandable without color or hover alone.
- Keep dependency editing and drag-to-change-status out of the first read-only release.
- Display non-task blockers in the detail/card content rather than inventing dependency tasks.
- A lack of edges is not evidence that simultaneous edits are safe.

Do not choose a graph library because a reference screenshot appears to use it. Evaluate layout, accessibility, license, bundle impact, and fit with the planned React viewer. SVG or a compatible library are both candidates. Fradelli tokens and components govern the surrounding UI; any missing shared primitive needs a DS task or approved exception.

## 6. Prompt handoff contract

Prompt copying is the first low-cost delivery. It does not start a process, reserve a task, or change canonical status. Distinguish “Copy start prompt” from a future “Start agent” action.

| Current condition | Default action | Prompt intent |
| --- | --- | --- |
| READY and start gates satisfied | Copy start prompt | Verify current eligibility, then execute authorized scope |
| IN_PROGRESS | Copy resume prompt | Inspect checkpoint and evidence; do only remaining work |
| BLOCKED or unresolved start gate | Copy investigate prompt | Identify/resolve blocker within scope; do not bypass it |
| PLANNED | Copy planning prompt | Refine plan or prerequisites; do not begin implementation |
| DONE | Copy review prompt | Inspect evidence and residual work without repeating completed work |
| CANCELLED | Inspect cancellation | Explain decision; require a separate decision before reopening |

Suggested English template, with fields filled by the generator:

```text
Start task {taskId}: {title}.

Task specification: fradelli/playbook: {taskPath}
Work repository: {repository}
Project checkpoint: fradelli/playbook: projects/{project}/ACTIVE.md

Read the applicable repository instructions, the Playbook CLAUDE.md,
the current checkpoint, and this task with its listed Inputs.
Recheck the canonical status, dependencies, external conditions, and
existing work before starting. Do not repeat completed implementation.

Execute the authorized task scope, preserve concurrent work, run the
required validation, and update the roadmap through its defined workflow.
If a consequential decision is missing, explain the options and your
recommendation, ask the maintainer, and continue independent work.
```

For resume: replace the opening with “Resume task {taskId} from its current checkpoint and evidence. Execute only the remaining work.” For planning, investigation, or review, replace execution wording accordingly. For a design-only task such as PB-E03-T07, explicitly preserve its proposal/approval boundary.

Generate identifiers and paths, not a copy of the entire task or every repository rule. Avoid stale embedded status assertions. The executing agent rereads current files after paste. Show the target repository beside the copy action; do not assume every harness starts in the Playbook directory. Do not embed machine-specific absolute paths in a portable prompt by default.

Clipboard behavior:

- Announce success only after a successful write.
- Handle unavailable API and rejected writes with a selectable-text fallback.
- Preserve readable line breaks and support keyboard use.
- Test localhost and the LAN scenario: Clipboard API availability differs for insecure HTTP origins.
- A repeated copy must not create duplicate executions or write status.

Keep prompt construction independent of DOM rendering so it can be reused after the React migration and eventually by adapters. A small patch in the current viewer is reasonable if the maintainer wants this benefit before T08; do not build the whole replacement UI twice.

## 7. Data semantics and documentation contract

### 7.1 Keep three concepts separate

| Concept | Meaning | Source |
| --- | --- | --- |
| Task status | Planned, ready, in progress, blocked, done, cancelled | Current project README, until an explicit migration |
| Eligibility and gates | Whether prerequisites permit starting or completing | Derived dependencies plus recorded conditions |
| Execution state | Whether an identified attempt is running, waiting, failed, or finished | Future adapter/event source; unknown before integration |

Do not infer a live process from IN_PROGRESS, a branch prefix, a recent file mtime, or a pulsing badge. A task can stay IN_PROGRESS after the agent exits because review or manual testing remains.

### 7.2 Shared eligibility and recommendation rules

Introduce a small pure domain module if it avoids duplicating logic between validation, data generation, prompts, and later execution adapters. Keep it dependency-free so roadmap checks still run without viewer packages. Proposed module names in this brief are suggestions, not existing files.

- Satisfied task dependency: DONE under the current rule. CANCELLED does not establish delivery; surface the unresolved relationship for a planning decision.
- Final task classification may still include DONE and CANCELLED. Do not conflate finality with dependency satisfaction.
- Candidate order: owner priority, then defined open-dependent impact, then ID. Use open direct-dependent count as the proposed initial interpretation and document it; ask only if the maintainer wants transitive or immediately released tasks instead.
- Keep an already running task distinct from candidates for new starts. A new high-priority task does not automatically authorize preemption.
- Return reason codes and explanatory text, not only a boolean `canStart`.
- Recheck on execution acceptance; a clipboard snapshot is not a reservation.
- Missing dependencies and invalid data must not appear as eligible work.

### 7.3 Operational metadata proposal

Preserve task Markdown and the seven required sections. The missing standard concerns operational facts, not another writing style guide.

Proposed fields, subject to a storage decision:

| Field | Purpose |
| --- | --- |
| taskId | Join with the canonical task |
| nextAction | Concrete remaining action, with a single designated source |
| conditionId, kind | Stable condition identity; decision, dependency, review, manual validation, external service, resource, or unknown |
| stage | Gates start or completion |
| state | Open, satisfied, or unknown |
| reason | Plain explanation of the condition |
| owner | Person or role responsible, if known |
| resolutionAction | What removes the condition |
| observedAt, source | When and from where the information was confirmed |
| evidence | Task, PR, document, or verification reference |

Do not interpret every existing `external` string as either permanently blocking or automatically satisfied. Migrate open conditions with reviewed evidence. Preserve original text until the new source is established. Unknown remains unknown.

Storage recommendation for the first implementation: a compact versioned operational record per project, joined by task ID, without duplicating status or priority. The exact schema/path and treatment of existing ACTIVE next actions need a decision. Either retain ACTIVE as the authoring source for those fields or generate it as a projection after an approved migration; do not maintain two independent writable next actions.

Validate schema version, task references, timestamps, permitted values, and duplicate/conflicting records. Avoid extending the current simple frontmatter parser into an untested nested-YAML parser. A sidecar JSON contract is one candidate, not a decided requirement.

### 7.4 Document discoverability

Selectively index Playbook-owned decision/engineering documents and watch their changes. The legacy Suna documents under `docs/` are still being relocated, so recursively exposing everything is not the default solution. Make the future `docs/decisions/roadmap-visual-map.md` discoverable.

Retain the writing standard, templates, and canonical source rules. Add the operational contract, prompt contract, and execution adapter contract in their appropriate scopes. Keep current instructions separate from historical evidence.

The existing update procedure is packaged under `.claude/skills/update-roadmap/SKILL.md` and the root instructions explicitly name Claude Code. Propose a harness-neutral workflow with thin Claude/Codex entry points; do not claim the Claude command is automatically available in Codex. Preserve repository confirmation requirements until explicitly revised.

## 8. Later execution tracking and orchestration

Model a task as having zero or more executions. One execution has its own identifier, task ID, harness, reported model, repository/worktree, branch, session reference, start/end times, last observed activity, stage, result, and evidence. A retry or different agent is another execution, not a rewrite of the task's history.

Suggested states for design discussion: queued, starting, running, waiting for input, validating, finished, failed, cancelled. Staleness is an observation about missing signals, not automatic proof of failure. Distinguish successful process completion from acceptance of the task.

A later adapter contract should expose capabilities explicitly: start, resume, inspect, stop, supported model selection, events, and session links. Unsupported capabilities remain unavailable. Changing a model may require another session; do not promise universal hot switching.

Recommended event envelope: event ID, execution ID, task ID, source, timestamp, event type, schema version, and a compact payload. Handle duplicate/out-of-order delivery, reconnects, restarts, and stale observations. Use an operational store for frequent events; publish durable evidence to the roadmap at meaningful milestones. The exact store and deployment are not selected.

Before enabling start/stop from the UI, resolve:

- Atomic task claiming and conflicting claims from two clients.
- Safe release or expiry of a claim after process failure.
- Branch/worktree ownership and protected existing changes.
- Shared-file/resource conflicts and the maintainer's review capacity.
- Serialization or revision checks for updates to shared roadmap files.
- Authentication and authorization for execution commands, especially when LAN access is enabled.
- Idempotent commands and truthful acknowledgement of accepted versus running work.
- Limits and visibility for retries and supported cost reporting.
- Separation of private session logs/credentials from the public Playbook repository.

The current daily status commit is a local workflow, not distributed synchronization. A second browser pointed at the same server sees that server's files; an independent clone or cloud session does not see unpushed changes. Select an authoritative operational service or explicit synchronization policy before promising cross-machine real time.

Do not implement a public remote command endpoint by extending the present read-only LAN server without the execution design. Cloud hosting, unattended autonomous dispatch, automatic merge, and automatic model routing are outside the initial viewer delivery.

## 9. Alternatives discussed and how to evaluate them

The following is a documentary comparison researched on 2026-11-29, not an installation benchmark. Recheck current documentation, releases, licenses, Windows support, and integration capabilities before adoption. No tool was selected by the user.

| Tool | Relevant fit | Limitation or adoption question | Official source |
| --- | --- | --- | --- |
| Roadmapped | Git-backed YAML tasks, computed dependencies, CLI/MCP, live file-driven dashboard | Schema migration; dynamic priority differs from P0-P3; prove one consolidated cross-project view rather than separate repo windows | https://roadmapped.dev/ and https://github.com/5e1y/roadmapped |
| TaskView | Dependency graph, Kanban, sprints, Community self-hosting, MCP | Git integration is issue sync, not commits/branches/PR linking; data moves to another system; source-available license | https://taskview.tech/compare/editions and https://taskview.tech/project-management-for-software-teams |
| Orchestrator / Agent Orchestrator | Candidate execution layer for agents, models, sessions, and reviews | Verify actual adapters and Windows workflow with a real task; reconcile its tracker with Playbook | https://github.com/OrchestratorInc/agent-orchestrator |
| Paperclip | Agent assignments, history, approvals, budgets, continuing operations | Potentially more organizational structure than the immediate viewer problem needs | https://github.com/paperclipai/paperclip |
| Vibe Kanban | Visual coding-agent workflow and worktree/review reference | Company shutdown announced 2026-04-10; project continues community-maintained; assess maintenance before adoption | https://vibekanban.com/ and https://vibekanban.com/blog/shutdown |
| Backlog.md | Markdown tasks with CLI/MCP and browser workflow | Useful reference for consistent writes; does not by itself establish full session supervision | https://github.com/MrLesk/Backlog.md |
| Beads | Dependency-aware work selection and atomic claiming | Changes storage/workflow; useful coordination reference rather than a drop-in viewer | https://github.com/gastownhall/beads |
| depviz | Dependency visualization reference | Narrower than runtime orchestration | https://github.com/moul/depviz |

Roadmapped's documentation describes initialization that installs workflow/configuration pieces and a Git hook, and updating from GitHub HEAD. Evaluate version control and integration effects in an isolated pilot. Its task graph and its Graphify-powered code/document knowledge graph are different views; neither automatically proves execution monitoring.

TaskView's MCP allows clients to read/write work through its API. MCP access alone does not establish process launch, model routing, or detection of a stalled agent. It is a useful management candidate if the maintainer chooses an application/database as the source of tasks. Source: https://taskview.tech/docs/integrations/mcp.

Recommendation: retain Playbook as the planning source for now. Compare Roadmapped if reducing tracker maintenance becomes a goal. Compare Orchestrator for the execution layer. Consider TaskView if the maintainer is willing to move task ownership outside Git. Do not create a permanent bidirectional sync project without a demonstrated need.

Use the same approximately ten real tasks in a pilot: two projects, a cross-project dependency, a manual gate, a blocked task, a resumed task, and a review/merge checkpoint. Score task selection clarity, prompt/session handoff, interruption recovery, Windows support, source ownership, exportability, and maintenance effort. Keep the pilot separate from canonical data until the migration choice is made.

## 10. Implementation sequence and file impact

These are work packages, not allocated IDs or owner-approved priorities. Inspect existing IDs before registration. Keep one task per work repository and link DS work separately.

| Package | Reuse or change | New work | Completion evidence |
| --- | --- | --- | --- |
| A. Baseline and design | PB-E03-T07 and current viewer | Two real-data options and explicit choice | Approved design in T07's existing destination; updated task inventory |
| B. Shared task semantics | Generator and validator | Small pure eligibility/recommendation module if justified | CANCELLED, gates, ranking, missing dependency, and dependent-count tests agree |
| C. Prompt handoff | Current Copy ID action, routes, task data | Pure prompt builder and accessible fallback | All intent variants verified; copy makes no roadmap mutation |
| D. Operational facts | ACTIVE, task specs, writing/integration rules | Chosen metadata contract and migration for open work | Every active/blocked example has a reason/action or explicit unknown, with one source |
| E. Viewer foundation | PB-E03-T08, server/reload behavior | React/design-system implementation per existing scope | Original routes work; check needs no packages; viewer installs without token |
| F. Operational home and graph | Approved T07 design, generated data, strategic map | Task graph and detail panel, recommendation presentation | Real scenarios understood from visible summaries; responsive/accessibility checks |
| G. Document navigation and workflow | Document roots/watch roots; update-roadmap procedure | Selected document catalog and harness-neutral contract | Decision docs searchable/live; one documented update procedure |
| H. Execution pilot | Existing roadmap and session handoff | Vendor/adapter comparison and decision | Complete real task flow with restart/waiting/review evidence |
| I. Runtime integration | Only after H and execution design | Execution store, adapters, events, controls | Claims, restart, duplicated events, stale signals, and authorized commands verified |

B and C can be prepared independently of React and carried forward. D informs truthful operational displays. E and F must be scheduled to avoid a full vanilla-JavaScript redesign followed by a second rewrite. If the maintainer wants immediate copy functionality while T08 is dependency-blocked, ship only that small reusable slice first. Do not upgrade P3 work or bypass DS-E01-T06 without a maintainer decision.

Expected change surface:

- `scripts/build-roadmap-view.mjs`: objective summaries, derived recommendations/gates, selected document catalog, graph payload.
- `scripts/roadmap-check.mjs`: shared dependency semantics and approved metadata validation.
- `scripts/build-roadmap-view.test.mjs` and `scripts/roadmap-check.test.mjs`: meaningful policy and parsing cases.
- `viewer/app.js`: prompt action and any interim small fix; later replaced under T08.
- `viewer/map.js` and `scripts/roadmap-map.mjs`: preserve existing strategic map semantics; avoid silently repurposing it as the task graph.
- `viewer/server.mjs`, `viewer/live.js`, `viewer/start.mjs`, `viewer/watch-changes.mjs`: preserve live behavior; extend only as needed for selected document sources and approved build integration.
- `scripts/viewer-server.test.mjs`: preserve main-checkout/worktree reload and restart coverage.
- `viewer/` package manifest, lockfile, and React source: follow T08; exact structure follows the approved design and repository standards.
- `scripts/design-system-check.mjs`, tests, and workflow: align with installed exact version under T08.
- `templates/`, `standards/general/`, project indexes/ACTIVE: only the approved schema/workflow and scoped roadmap changes.
- `docs/decisions/roadmap-visual-map.md`: reuse T07's intended decision artifact; this handoff does not replace its required mockups or approval.

## 11. Acceptance and verification plan

Run `npm run roadmap:check`, the relevant tests, and `git diff --check` before commits. Run the full existing suite after generator/validator/server changes as required by repository policy. Keep roadmap checks executable without installing viewer packages.

Add focused tests for these behaviors:

1. READY plus a CANCELLED prerequisite is not presented as startable under current policy.
2. Priority ties use the documented impact criterion, then ID, without silently changing owner priorities.
3. Open direct dependents and tasks immediately released by completion have distinct counts.
4. Start gates, completion gates, satisfied gates, and unknown conditions produce distinct explanations.
5. A blocked task with no pending task dependency still has a human-action reason or an explicit missing-reason state.
6. Prompt actions select start/resume/investigate/plan/review appropriately and include the correct repository and task path.
7. Clipboard failure exposes selectable text and never claims success or changes status.
8. Graph edges retain cross-project prerequisites under filtering; completed branches expand predictably.
9. Data refresh preserves selected task and focus; deletion of the selected task yields an understandable fallback.
10. Allowed document additions/edits update the catalog without unintentionally indexing legacy content.

Manually verify 1440, 390, and 320 px; keyboard-only navigation; visible focus; readable statuses without color; no page-level horizontal overflow; and a usable mobile/list alternative to the graph canvas. Preserve reload after page changes, server restart, and updates in a worktree. LAN behavior requires actual second-device evidence where claimed.

User-facing scenarios:

- From the home, explain why KZ-E06-T14 is waiting without scrolling through its entire document.
- Distinguish PB-E03-T06's remaining validation from an actively running implementation.
- Explain why each recommended task appears before another.
- Select a task, inspect its dependencies, and copy an actionable prompt without typing its ID.
- Explain a cross-project dependency without removing it through a project filter.
- Identify missing runtime telemetry without representing it as agent inactivity or failure.

Proposed usability target for maintainer review: identify current work, the top actionable recommendation, and one intervention within roughly ten seconds each. Treat this as a target to confirm in the mockup review, not as measured evidence or an approved requirement.

For the later runtime stage, additionally test two simultaneous claims, rejected starts, cancellation acknowledgement, event duplication/reordering, agent/server restart, offline reconnection, and task acceptance remaining separate from process exit.

## 12. Questions to resolve at the relevant boundary

Do not ask all of these before doing useful work. Inspect current evidence first, then ask the smallest set needed for the next deliverable. Record answers once and reuse them.

| Decision | Recommendation | When needed |
| --- | --- | --- |
| Operational home or graph-first primary view? | Operational home plus focused graph; show both T07 mockups | Before implementing the new navigation |
| Prompt copy before React migration? | Ship a small reusable slice if T08 remains blocked | Before scheduling C versus E |
| Where do gate/owner/freshness facts live? | A compact structured source with no duplicate status; explicit ACTIVE ownership | Before metadata migration |
| Which agent surfaces must be controlled? | Name actual desktop/CLI/cloud harnesses and machines, then verify adapters | Before execution pilot |
| Build runtime or integrate an existing tool? | Pilot first; retain Playbook planning during comparison | Before execution service implementation |
| Keep Git as task source or migrate to another tracker? | Keep Git initially | Only if adoption/migration is proposed |
| Priorities of new tasks and any T08/DS-E01-T06 acceleration? | Present dependency impact and let the maintainer set levels | Before roadmap registration or reprioritization |
| Product language? | Preserve current English UI initially; prompt/localization choice can be separate | Only if Portuguese UI/prompts are proposed |
| Direct start/stop versus copy-only first release? | Copy-only first, runtime controls later | Before expanding the read-only epic scope |

Already established: centralize projects; improve now/next/waiting visibility; provide a low-friction task-to-harness handoff; preserve evidence and useful documentation. Do not ask the maintainer to restate these goals.

Already recorded in repository tasks: React rewrite and design-system components under T08, without token-based installation; T07 design selection precedes that work. Do not present these as entirely new proposals, and do not misreport them as implemented.

## 13. Handoff prompt for the implementation chat

```text
Use the attached Playbook operational dashboard and agent coordination
implementation brief to continue this project.

First reconcile it with the current fradelli/playbook checkout, its rules,
ACTIVE checkpoints, PB-E03-T07, PB-E03-T08, and their dependencies.
Tell me what already exists, what has changed, and what should be reused,
modified, or created. Do not repeat completed work.

Prepare the concrete design and implementation sequence. Ask me only
unresolved questions that affect the next deliverable, explain your
recommendation, and keep progressing on independent work. Preserve the
repository's task registration, priority, worktree, and review workflow.

Start with operational clarity, truthful dependency/readiness behavior,
and contextual copy prompts. Coordinate the UI with the already planned
React/design-system migration. Keep full agent orchestration and tracker
migration as separate decisions supported by a practical pilot.

Implement the agreed slices, verify the user-facing scenarios, and record
evidence and remaining work. Do not treat suggestions in the brief as
maintainer-approved decisions or mark a task done without its criteria.
```

One implementation chat can cover the viewer and prompt handoff. Use a separate chat for the runtime/vendor pilot only when that work starts, with this same decision record as shared context. Keep shared-file edits coordinated.

## 14. Reference paths and external sources

Repository inputs are relative to the `fradelli/playbook` root so this document remains portable:

- `CLAUDE.md`, `AGENTS.md`, `README.md`, `package.json`.
- `projects/playbook/ACTIVE.md`, `projects/playbook/README.md`.
- `projects/playbook/epics/E03-roadmap-viewer/README.md`.
- `projects/playbook/epics/E03-roadmap-viewer/T07-design-visual-map-for-developers.md`.
- `projects/playbook/epics/E03-roadmap-viewer/T08-use-design-system-components.md`.
- `standards/general/writing.md`, `standards/general/playbook-integration.md`, `standards/general/pull-requests.md`.
- `.claude/skills/update-roadmap/SKILL.md`.
- `scripts/build-roadmap-view.mjs`, `scripts/roadmap-check.mjs`, `scripts/roadmap-map.mjs`, associated tests.
- `viewer/app.js`, `viewer/index.html`, `viewer/styles.css`, `viewer/map.js`, `viewer/markdown.js`, `viewer/live.js`, `viewer/server.mjs`, `viewer/start.mjs`, `viewer/watch-changes.mjs`.

External references are evaluation inputs, not installation instructions or accepted product decisions:

- [Roadmapped product](https://roadmapped.dev/) and [source](https://github.com/5e1y/roadmapped).
- [TaskView product](https://taskview.tech/), [editions](https://taskview.tech/compare/editions), [integration limits](https://taskview.tech/project-management-for-software-teams), and [MCP](https://taskview.tech/docs/integrations/mcp).
- [Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator), [Paperclip](https://github.com/paperclipai/paperclip), [Vibe Kanban](https://vibekanban.com/), and [company shutdown notice](https://vibekanban.com/blog/shutdown).
- [Backlog.md](https://github.com/MrLesk/Backlog.md), [Beads](https://github.com/gastownhall/beads), and [depviz](https://github.com/moul/depviz).
- [Clipboard API writeText requirements](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText).

The two screenshots supplied in the discussion are visual inspiration for dependency graphs. Their meaningful layout characteristics are described in section 5.4 so implementation does not depend on temporary attachment paths. Request or reopen the originals only if exact visual comparison becomes necessary.

## 15. Confirmed live update requirement

On 2026-11-30, the maintainer requires the running viewer to follow changes to the checkout it serves without manually restarting the server or refreshing the browser for ordinary source and roadmap changes.

| Change in the served checkout | Expected behavior |
| --- | --- |
| Task, status, dependency, or indexed document | Regenerate data and update connected pages |
| UI component or style | Apply hot replacement or reload the page automatically |
| Server or data generator code | Restart the server on its assigned port and reconnect open pages |
| Pull, merge, or branch checkout affecting those files | Apply the corresponding data, UI, or server refresh |
| Dependency manifest, lockfile, or bootstrap configuration | Detect the change and report any required install or full restart; do not claim that old code is current |

The server follows one checkout/worktree. Updating a different worktree or remote branch does not switch its source. The Playbook main checkout remains on main under its existing rules; branch-change scenarios are verified in an isolated worktree. A separate development instance can serve an implementation branch on its own port. The requirement does not authorize automatic checkout, pull, merge, or dependency installation.

Acceptance scenarios for the implementation: edit a task, edit a UI component/style, edit the server/generator, pull or merge a changed source file, and switch between compatible branch versions in an isolated worktree. In each supported case the existing page reaches the updated content without a manual browser refresh; server restarts preserve the port. Test manifest/bootstrap changes separately and show a truthful action-required state where automatic recovery is unsupported. Keep branch/worktree source identity distinguishable from runtime activity.

The maintainer authorized merging this planning update before starting PB-E03-T07. That merge records the brief and requirements; it does not approve a mockup, start the task, change its priority, or complete the design and implementation work.
