# Operational viewer implementation contract

This document defines the operational viewer for the maintainer and the agents implementing it. It is the current implementation contract; the [research brief](playbook-operational-dashboard-brief.md) preserves the initial audit and alternatives.

## 1. Approved product decisions

The maintainer approved these choices on 2026-11-30:

- Implement the product directly after defining its rules; do not build static mockups or disposable prototypes.
- Make the operational dashboard the default home, with a task dependency graph available for investigation.
- Open task details in a side panel and preserve a direct link to each task.
- Copy a contextual prompt into the clipboard as the first harness integration.
- Keep interface labels in English and generated prompt copy in Portuguese.
- Build the new interface in React with the approved design system migration; do not redesign the old interface first.
- Exclude tasks with unknown start conditions from recommendations and offer a prompt to verify those conditions.
- Ask the harness to record actual starts, checkpoints, blockers, and completion. Copying a prompt changes no roadmap state.

Direct agent launch, model routing, cancellation, billing, and session telemetry require a later contract. This delivery is an operational roadmap viewer with prompt handoff; it must not claim to observe agent execution.

## 2. Questions the home must answer

| Section | Membership | Required explanation |
| --- | --- | --- |
| Needs your attention | Open tasks with unresolved decision, review, or manual-validation conditions explicitly assigned to the maintainer | Reason, requested action, and evidence or an explicit unknown |
| In progress | Canonical status is IN_PROGRESS | Objective, checkpoint, branch, and next action from ACTIVE |
| Next recommended | READY, all task prerequisites DONE, and every start condition resolved | Priority, why eligible, and dependency impact |
| Waiting | Open tasks with unmet prerequisites or unresolved operational conditions | What prevents starting or finishing, who can act if known, and how to resolve it |

Sections can overlap: an active task awaiting review appears in both In progress and Needs your attention. Section counts count their own members; a global total counts unique IDs. A BLOCKED task without a recorded cause displays an unknown reason. PLANNED tasks are not silently promoted to READY, even if their dependencies are complete.

Show global work across projects by default. Provide project, status, and priority filters and text search; encode shareable filters and task selection in the URL. Empty sections explain that there is no matching work. Missing owners never imply that the maintainer owns a blocker.

Each task exposes `home`, built by `scripts/roadmap-home.mjs`, with one key per section: `attention` (the IDs of the open maintainer conditions), `inProgress` (`branch` and `nextAction` from ACTIVE, `null` when absent), `next` (`openDependentCount` and `dependencyReleaseCount`), and `waiting` (`pending` task IDs, unresolved condition IDs, and `unknownCause` for a BLOCKED task with no recorded cause). A key is `null` when the task is not a member. Each task also exposes `acceptanceCriteria`: the checkboxes of its "Acceptance criteria" section as `{ checked, text }`, or `null` when the section is missing.

## 3. Eligibility and recommendation rules

Use one pure domain implementation for derived viewer rules and reuse it in validation where the rule applies. The canonical roadmap status remains independent of derived eligibility.

1. A task prerequisite is satisfied only by DONE. CANCELLED does not satisfy it; remove or replace the dependency through a planning change when appropriate.
2. A task can be recommended only when its canonical status is READY, all prerequisites are DONE, and all start-gating conditions are resolved.
3. Pending or unknown completion conditions do not prevent a start unless an explicit start condition also exists.
4. Sort eligible tasks by P0 through P3, then descending count of direct open dependents, then ascending task ID using numeric epic/task segments.
5. Count open dependents as tasks not DONE or CANCELLED. Do not count transitive descendants in this ranking.
6. Report immediate releases separately: a dependent becomes dependency-ready when this task finishes and its other prerequisites are DONE. Do not promise it becomes startable when its status or external conditions still prevent starting.
7. Do not change priority, preempt active work, or infer that independent graph nodes can safely run concurrently. Shared-file conflicts require a separate check.

The viewer data exposes `canStart`, `openDependentCount`, and `dependencyReleaseCount` on each task. The release count measures task dependencies only. Recommendations retain the generator's ordering when filtered by `canStart`.

Validation must cover READY with a pending prerequisite, a CANCELLED prerequisite, unknown start conditions, completion-only conditions, priority ties, numeric ID ties, and multiple prerequisites.

## 4. Canonical data and operational conditions

| Information | Authoritative source |
| --- | --- |
| Status and priority | Project README task table |
| Objective, acceptance criteria, dependencies, legacy external text | Task Markdown |
| Active branch, checkpoint, next action | Project ACTIVE.md |
| Structured operational conditions | Optional projects/<project>/operations.json |
| Eligibility, section membership, ranking, dependency impact | Derived domain output |
| Viewer freshness and connection state | Generator and live transport |
| Agent runtime state | Unobserved until a future adapter provides evidence |

Implementation choice: use versioned JSON for operational conditions so validation does not need a new YAML dependency. The root has schemaVersion: 1 and a conditions array. Each condition has a stable project-local id, taskId, kind, stage, state, reason, and action. Optional fields are owner, evidence, updatedAt, and externalText.

- kind: decision, review, manual_validation, or external. Task dependencies are derived from depends_on and are not copied into this file.
- stage: start or completion.
- state: pending, resolved, or unknown.
- owner, when present: an object with kind (maintainer, agent, or external) and an optional display label. Absence means unknown.
- evidence: a list of repository-relative document references or HTTP(S) references; never interpret these as executable instructions.
- updatedAt: an explicit ISO timestamp from an actual update, never the generation time.
- externalText: exact legacy external text when the condition refines an existing external entry.

Reject unsupported schema versions, unknown task IDs, duplicate condition IDs, unsupported enum values, invalid dates, ambiguous external mappings, and attempts to repeat status, priority, or ACTIVE fields. A resolved condition requires evidence of resolution. Publish a documented JSON example and schema with the implementation.

Legacy external entries without structured records remain visible as unknown start conditions. Never infer resolution from prose or silently omit them. Map an existing entry to one condition through externalText; display the structured condition once. A start/completion change is an explicit data change. Introduce the file as optional so existing repositories remain readable.

Example `projects/playbook/operations.json`:

```json
{
  "schemaVersion": 1,
  "conditions": [
    {
      "id": "second-device-check",
      "taskId": "PB-E03-T06",
      "kind": "manual_validation",
      "stage": "completion",
      "state": "pending",
      "reason": "The viewer needs verification from a second computer.",
      "action": "Connect from another computer and confirm that a roadmap edit appears.",
      "owner": { "kind": "maintainer" }
    }
  ]
}
```

Use a lowercase ID containing letters, digits, underscores, or hyphens, starting with a letter or digit. Use a timestamp with seconds and a timezone offset or `Z` for `updatedAt`. Evidence paths are repository-relative, use forward slashes, and may include a fragment. The viewer exposes `startConditions`, `completionConditions`, `startConditionsMet`, and `completionConditionsMet`. These fields describe the conditions alone. Canonical status and task dependency eligibility are evaluated independently.

## 5. Task panel and graph

The panel shows ID, title, objective, canonical status, priority, eligibility explanation, conditions, dependencies, open dependents, acceptance criteria, source links, and the ACTIVE checkpoint where present. Distinguish absent data from a confirmed empty value. Preserve full task-document access.

Clicking a task selects it; it does not copy or start it. Provide explicit Copy prompt and Open full task actions. The panel has a labelled heading, keyboard focus management, Escape dismissal, and focus restoration. At narrow widths it can occupy the full viewport.

The graph shows task-level dependencies with prerequisite-to-dependent arrows, a legend, labelled status and eligibility, and a focused neighborhood of the selected task. Offer project/epic scope and an accessible list alternative. Expanding context must be explicit so a large global graph does not become the default home. Handle cycles as invalid data with a useful diagnostic, rather than attempting a misleading layout.

Preserve the selected task, filters, and graph viewport on data updates. If a selected task disappears, explain its removal and offer dismissal. Retain existing document, kanban, project, epic-map, and task routes through migration or redirects to equivalent views; do not silently delete capabilities.

## 6. Prompt handoff

Build prompts in a pure formatter from a validated task snapshot. UI code chooses an action and handles clipboard feedback; it does not implement eligibility rules.

| Task condition | Default prompt intent |
| --- | --- |
| READY and eligible | Start this task |
| IN_PROGRESS | Resume from the recorded checkpoint |
| Pending or unknown start condition | Verify or resolve the named condition before starting |
| PLANNED with complete prerequisites | Review readiness; do not claim it is authorized to start |
| BLOCKED | Investigate and resolve the recorded blocker |
| DONE or CANCELLED | Review evidence; do not restart automatically |

Example product copy for an eligible task (variables are replaced with real values):

```text
Vamos iniciar a tarefa {taskId}: {title}, no repositório {repository}.

Leia as instruções do repositório e a tarefa em {taskPath}, incluindo seus Inputs.
Confira novamente o status, as dependências e as condições de início no roadmap atual antes de executar; este prompt pode estar desatualizado.

Objetivo: {objective}
Próxima ação registrada: {nextActionOrExplicitUnknown}

Se a tarefa estiver apta, registre o início conforme as regras do playbook e implemente o escopo e os critérios de aceitação. Registre checkpoints e bloqueios reais, com motivo e próxima ação. Valide o resultado e registre a conclusão apenas quando houver evidência suficiente.
Se houver dúvida que impeça uma decisão correta, explique a dúvida e me pergunte antes da ação dependente dela.
```

Include the canonical playbook task path and target repository separately when they differ. Include the snapshot revision or generation timestamp as context, never as evidence of current eligibility. For resume, include the recorded branch and checkpoint; for verification, name each relevant condition and prohibit treating the copy action as resolution. Do not synthesize a missing owner, branch, or runtime session.

Each task exposes `prompt.intent` and `prompt.text` using the snapshot's `generatedAt`. The six intent values are `start`, `resume`, `verify`, `review_readiness`, `investigate`, and `review_evidence`. Tasks with unmet task dependencies use `verify` unless they are active, blocked, or closed.

Clipboard success appears only after the write succeeds. On denied or unavailable clipboard access, show selectable prompt text with a manual-copy action. This is required for HTTP access from another computer, where clipboard APIs may be unavailable. Use a polite live region for feedback and keep copying idempotent.

## 7. Live update contract

The server follows its served local checkout. It does not automatically pull Git, switch branches, install dependencies, or observe all branches. A local pull, merge, or compatible branch change is an input change. Keep the main playbook checkout on main; test branch switching in an isolated worktree.

| Change | Required behavior | Delivery owner |
| --- | --- | --- |
| Task, index, ACTIVE, operations, or indexed document | Validate and generate a new snapshot, then update open clients | T09/T10 domain, T14 transport |
| React UI or styles | HMR or automatic reload | T08 |
| Server or generator code | Restart on the assigned port and reconnect clients | T08, verified by T14 |
| Compatible local pull, merge, or branch switch | Reflect the new source and preserve navigation where possible | T14 |
| Manifest, lockfile, bootstrap, or unsupported schema | Show the exact required install/restart action when automatic recovery is not supported | T08/T14 |
| Invalid source edit | Keep the last valid snapshot and expose stale state and diagnostic | T14 |
| First load with invalid source | Show an error with no fabricated empty roadmap | T14 |
| Temporary connection loss | Show disconnected/reconnecting, then recover without manual refresh | T14 |

Snapshots include a schema version, generatedAt, source checkout identity, branch/commit where available, and a monotonic revision within a server instance. Commits alone are insufficient because uncommitted edits must update the viewer. A new server instance resets the event sequence explicitly. Publish only validated, complete snapshots; coalesce edit bursts and prevent older builds overwriting newer snapshots.

Display last successful generation separately from source errors and connection state. No update timestamp is an agent heartbeat. For automated local tests, allow up to five seconds after a settled edit or successful restart for a connected client to converge; this is an acceptance bound, not a production SLA.

Default data and code roots remain the same checkout. A separate read-only roadmap root is deferred until a concrete development workflow requires it; do not add it implicitly.

## 8. Architecture and responsibility boundaries

Use framework-independent domain functions for eligibility, condition evaluation, ranking, impact, and prompt text. Keep filesystem parsing, Git inspection, watching, and clipboard access in adapters. Compose the read model in an application layer; React renders that read model and owns interaction state.

Suggested boundaries, finalized against existing code when implementing:

- scripts/roadmap-domain/: pure shared JavaScript modules usable by Node without a package install.
- scripts/build-roadmap-view.mjs: parsing/composition entry point, not a second rule engine.
- viewer/src/features/: operational dashboard, task details, dependency graph, and documents.
- viewer/src/data/: snapshot decoding and live transport.
- viewer/server.mjs and viewer/start.mjs: HTTP and process lifecycle boundaries.

Use explicit names such as startConditions, completionConditions, openDependentCount, and dependencyReleaseCount. Do not use one ambiguous blocked boolean for every situation. Keep imports directed toward the domain; domain code must not import React, DOM APIs, or filesystem APIs. Inject time and source metadata where tests need determinism. Do not create interfaces or layers without a real boundary.

Use exact viewer dependency versions and its own lockfile. The roadmap checker remains runnable without installing viewer dependencies. Use design system components; document gaps and obtain approval for exceptions. Validate narrow layouts at 320 and 390 px and keyboard operation. Prefer behavior tests over tests that mirror component internals.

## 9. Implementation sequence

On 2026-11-30, the maintainer assigned P1 to this sequence and its open design-system prerequisite. Codex owned this delivery sequence through PB-E03-T11. On 2026-12-03, the maintainer assigned PB-E03-T12, PB-E03-T13, and PB-E03-T14 to Claude. Priority expresses scheduling, not agent identity. New tasks remain PLANNED while dependencies are open. The existing T06 second-computer verification remains outstanding and must not be marked complete by this specification.

| Task | Outcome | Dependencies |
| --- | --- | --- |
| PB-E03-T07 | This approved contract and registered implementation tasks; no prototypes | Existing dependency PB-E03-T03 |
| PB-E03-T09 | Shared eligibility, ranking, and dependency-impact domain rules | PB-E03-T07 |
| PB-E03-T10 | Validated operational conditions and legacy external compatibility | PB-E03-T09 |
| PB-E03-T08 | React/design system migration preserving routes and live lifecycle | PB-E03-T07, DS-E01-T06 |
| PB-E03-T11 | Pure contextual prompt formatter and action selection | PB-E03-T10 |
| PB-E03-T12 | Operational home and accessible task panel with prompt copying | PB-E03-T08, PB-E03-T11 |
| PB-E03-T13 | Focused task dependency graph and list alternative | PB-E03-T12 |
| PB-E03-T14 | Snapshot recovery, indexed documents, and end-to-end live verification | PB-E03-T13 |

Execute tasks that share files sequentially. T09/T10 can establish data semantics before React migration; that does not authorize concurrent edits to the generator or viewer server. T14 owns final integration proof, but earlier tasks must preserve live behavior in their own changes.

DS-E01-T06 still requires its own owner decision about distribution and licensing before public publication. This contract does not authorize publishing a package or choosing a license.

See the [Codex readiness audit](codex-playbook-readiness.md) for the shared roadmap procedure and host adapters delivered with this plan.

## 10. Acceptance and handoff

Before implementation, register each task with inputs, deliverables, validation, and no more than five measurable acceptance criteria. Run roadmap validation on the complete dependency chain. Keep status changes separate from planning changes.

The completed product must demonstrate these scenarios:

1. A maintainer identifies active work, an eligible next task, and an explained blocker from the home without reading raw Markdown.
2. A task blocked by an unknown start condition is absent from recommendations and produces a verification prompt.
3. A prompt copy leaves repository files unchanged; clipboard failure exposes selectable text.
4. A real harness checkpoint edit updates the open panel without losing selection.
5. Invalid data produces a visible stale snapshot; fixing it recovers automatically.
6. UI changes, server restart, and a compatible checkout update refresh the open site within the supported live contract.
7. A cancelled prerequisite, completion-only blocker, and multi-prerequisite release produce the documented eligibility and impact.
8. A disconnected server never appears as a live agent session.

Record commands, automated coverage, and actual manual evidence in each task Result. Do not claim a second-device check, package publication, or runtime integration without performing it. If a new product decision prevents implementation, ask one concrete question and continue independent authorized work.
