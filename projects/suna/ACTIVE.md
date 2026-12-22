# Active task

- **Task:** [SU-E00-T01](epics/E00-repository-governance/T01-connect-frontend-to-playbook.md)
- **Status:** IN_PROGRESS
- **Branch:** `claude/SU-E00-T01-connect-playbook`
- **Main input:** `fradelli/nextjs-suna-app: .github/workflows/ci-pr.yml`
- **Next action:** Review and merge [the draft pull request](https://github.com/fradelli/nextjs-suna-app/pull/90). The dependency audit fails on `developer` too and needs its own task.

## Resumption and parallel work

- 2026-12-22: SU-E00-T01 started on Claude; SU-E00 moves to IN_PROGRESS.
- Next candidate: [SU-E01-T01](epics/E01-progressive-web-app/T01-map-offline-areas.md), the owner priority since 2026-11-28. [SU-E01-T03](epics/E01-progressive-web-app/T03-make-suna-installable.md) is also `READY` and changes other files. Until SU-E00-T01 merges, the Governance job rejects `SU-` branches and titles.
- [SU-E04-T01](epics/E04-csharp-api/T01-bootstrap-api-repository.md) becomes `READY` when the owner creates the API repository.
- Each product epic starts with a task that decides its rules and adds its delivery tasks. That task needs no API code, so it can run while SU-E04 is built.
- Jira is history. Each epic names the `KAN-` epic it replaces.
