# Definition of ready

Use this checklist when planning or refining a task. Structural validation alone does not establish semantic readiness.

| Item | Evidence required |
| --- | --- |
| Outcome | One bounded, observable result in one repository; decomposition for separate repositories or independently deliverable outcomes |
| Inputs | Exact existing paths and relevant sections checked in the named repository; unknown or unavailable evidence explicitly reported |
| Rules | Relevant behavior, terms, permissions and failure cases defined; contradictions resolved by an authoritative decision |
| Current state | For a new or tighter check or rule: the existing code measured against it, with a decision for each conflict; otherwise a stated reason it does not apply |
| Acceptance | Observable criteria and a feasible check for each; no criterion depends on an unmade product decision |
| Dependencies | Existing task IDs and matching tables; every start prerequisite DONE before READY; external start conditions resolved |
| Shared files | Active branches and planned change surfaces checked for overlap; a coordination action for any conflict |
| Offline behavior | For a new screen or write, explicit behavior for lost connection, retries and recovery where applicable; otherwise a stated reason it does not apply |
| Screen states | For a new screen, what the person sees when it is empty, loading, and failed, and when an action is unavailable; for a changed screen, the states that change; otherwise a stated reason it does not apply |
| Verification | Required gates and any service or manual-check requirements identified; no fabricated passing result |
| Owner decisions | Scope and priority authorized; no unresolved product decision. Report semantic readiness separately from the later owner decision to promote to READY |

Promotion to READY is a separate authorization gate after the readiness audit, not a condition for reporting that a task is ready to propose.

Classify a gap as a fact to investigate, an owner decision, or a missing/open dependency. Record evidence and the exact resolution action. A task can be well specified while still waiting on a dependency; do not equate specification completeness with permission to start.
