# Active task

- **Task:** No task selected
- **Status:** —
- **Main input:** —
- **Next action:** start [SU-E01-T01](epics/E01-progressive-web-app/T01-map-offline-areas.md), the owner priority since 2026-11-28. [SU-E01-T03](epics/E01-progressive-web-app/T03-make-suna-installable.md) is also `READY`; it changes the manifest, icons, and layout metadata, not the offline map that SU-E01-T01 writes. Finish [SU-E00-T01](epics/E00-repository-governance/T01-connect-frontend-to-playbook.md) before opening a frontend pull request: until then, the Governance job rejects `SU-` branches and titles. In parallel, [SU-E04-T01](epics/E04-csharp-api/T01-bootstrap-api-repository.md) becomes `READY` when the owner creates the API repository.

## Resumption and parallel work

- Each product epic starts with a task that decides its rules and adds its delivery tasks. That task needs no API code, so it can run while SU-E04 is built.
- Jira is history. Each epic names the `KAN-` epic it replaces.
