# Active task

- **Task:** No task selected
- **Status:** —
- **Main input:** —
- **Next action:** Start SU-E01-T01. SU-E04-T01 waits for the owner to create the API repository.

## Resumption and parallel work

- 2026-12-22: SU-E00-T01 done ([PR #90](https://github.com/fradelli/nextjs-suna-app/pull/90), `1c83ca7`); the frontend accepts `SU-` branches and titles. SU-E00-T03, SU-E00-T06, and SU-E00-T07 have no open dependency and stay PLANNED until the owner promotes them.
- 2026-12-22: SU-E00-T01 started on Claude; SU-E00 moves to IN_PROGRESS.
- Next candidate: [SU-E01-T01](epics/E01-progressive-web-app/T01-map-offline-areas.md), the owner priority since 2026-11-28. [SU-E01-T03](epics/E01-progressive-web-app/T03-make-suna-installable.md) is also `READY` and changes other files.
- [SU-E04-T01](epics/E04-csharp-api/T01-bootstrap-api-repository.md) becomes `READY` when the owner creates the API repository.
- Each product epic starts with a task that decides its rules and adds its delivery tasks. That task needs no API code, so it can run while SU-E04 is built.
- Jira is history. Each epic names the `KAN-` epic it replaces.
