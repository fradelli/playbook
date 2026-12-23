# Active task

- **Task:** [SU-E00-T04](epics/E00-repository-governance/T04-add-repository-map-and-delivery-entry-points.md)
- **Status:** IN_PROGRESS
- **Main input:** `fradelli/nextjs-suna-app: .codex/agents/fradelli.toml`
- **Next action:** The owner trusts the frontend folder in Codex; then a new Codex session confirms that it finds `fradelli`.

## Resumption and parallel work

- 2026-12-22: SU-E00-T06 ([PR #91](https://github.com/fradelli/nextjs-suna-app/pull/91), `21562d7`), SU-E00-T07 ([PR #93](https://github.com/fradelli/nextjs-suna-app/pull/93), `540775c`), and SU-E00-T08 ([PR #94](https://github.com/fradelli/nextjs-suna-app/pull/94), `8d2887b`) done. SU-E00-T04 merged ([PR #92](https://github.com/fradelli/nextjs-suna-app/pull/92), `00a6a5b`) and waits only for the Codex proof.
- 2026-12-22: SU-E00-T01 done ([PR #90](https://github.com/fradelli/nextjs-suna-app/pull/90), `1c83ca7`); the frontend accepts `SU-` branches and titles. SU-E00-T03 has no open dependency and stays PLANNED until the owner promotes it.
- 2026-12-22: SU-E00-T01 started on Claude; SU-E00 moves to IN_PROGRESS.
- Next candidate: [SU-E01-T01](epics/E01-progressive-web-app/T01-map-offline-areas.md), the owner priority since 2026-11-28. [SU-E01-T03](epics/E01-progressive-web-app/T03-make-suna-installable.md) is also `READY` and changes other files.
- [SU-E04-T01](epics/E04-csharp-api/T01-bootstrap-api-repository.md) becomes `READY` when the owner creates the API repository.
- Each product epic starts with a task that decides its rules and adds its delivery tasks. That task needs no API code, so it can run while SU-E04 is built.
- Jira is history. Each epic names the `KAN-` epic it replaces.
