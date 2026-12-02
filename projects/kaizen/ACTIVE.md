# Active task

- **Task:** [KZ-E13-T01](epics/E13-installable-web-app/T01-remove-icon-background.md)
- **Status:** IN_PROGRESS
- **Branch:** `claude/KZ-E13-T01-remove-icon-background`
- **Main input:** `src/app/icon.png`
- **Next action:** `fradelli/nextjs-kaizen-app` PR #101 is merged. Check the tab in Chrome and Safari and the maskable preview, then finish the task, which makes KZ-E13-T02 `READY`.

- **Task:** [KZ-E14-T02](epics/E14-progressive-web-app/T02-plan-offline-work.md)
- **Status:** IN_PROGRESS
- **Branch:** `claude/KZ-E14-T02-plan-offline-work`
- **Main input:** `fradelli/nextjs-kaizen-app: docs/plans/pwa/OFFLINE-MAP.md`
- **Next action:** the owner approved the priority and the dependencies of KZ-E14-T06 to KZ-E14-T11, and `fradelli/playbook` PR #69 is open. Merge it, then finish the task.

## Resumption and parallel work

- 2026-11-30: KZ-E14-T01 done (PR #104, `eeb0bbf`).
- 2026-11-30: KZ-E11-T03 and KZ-E11-T05 done (PR #102, `95639a6`); KZ-E11-T04 is READY. Physical iOS and Android checks remain open.
- 2026-11-29: PR #101 (`63fb62b`) merged for KZ-E13-T01, which stays open for the visual checks.
- 2026-11-24: KZ-E00-T13 done (PR #100, `1ff0949`); the `scripts/` reorganization moved to KZ-E00-T19 (playbook PR #33).
- 2026-11-24: KZ-E00-T17 done (PR #98, `67443f0`). Kaizen has no local roadmap; its CI validates `KZ-` IDs against this index.

- KZ-E10-T09 paused on 2026-11-24 by owner decision, back to `READY`, so that KZ-E00-T17 can run first. To resume: review the package in `docs/plans/design-system/AJUSTES-DO-EXECUTOR-MIRA.md` and continue the Mira migration backlog. The executor and dialog package was authorized on 2026-11-13; warm-ups are excluded from the summary, and load is unilateral per side.

- Reorganization baseline: `27536ef`, the schedule integration from PR #86; the local history also records the Mira integration in `b37c215` from PR #84. This does not automatically close KZ-E10-T09 or prove a design system release or production.
- KZ-E00-T08 to KZ-E00-T11 were integrated into `developer` by PRs #87 to #90 (up to `e0834f3`): documentation organization and standardization, and the [local roadmap view](epics/E00-repository-governance/T11-apply-design-system-to-roadmap-view.md), opened with `pnpm roadmap:view`. The documentation reorganization does not start the drag and drop implementation.
- `@fradelli/ui` comes from the local package `vendor/fradelli-ui-mira-table-progress.tgz`, built from design system commit `698b828`; its `dist/` is identical to the published `0.7.0`. Replace it with the corrective release planned in DS-E04-T03.
- Own roadmap app and multi-project hub: a proposal with no registered task or plan. Do not start without an approved task.
- KZ-E06-T26 keeps the original commits and results in the task itself. Do not repeat the implementation from the old checkpoints.
- The [drag and drop](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/AGENDA-DRAG-AND-DROP.md) plan is linked to [KZ-E11](epics/E11-schedule-evolution/README.md), without starting its execution. The [documentation reorganization](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/REORGANIZATION-2026-11.md) preserves existing statuses and dependencies.
- KZ-E06-T23: implementation delivered, full manual journey pending. KZ-E06-T14: virtual keyboard and safe area on a physical device pending.
- KZ-E06-T22 and KZ-E06-T25 remain done; see their respective tasks for details.
- Technical audit of 2026-11-23 on `developer` (`364c71f`) recorded as KZ-E00-T12 to KZ-E00-T16 and in [KZ-E12](epics/E12-code-health/README.md). KZ-E00-T12 is done: the supported agent is now Claude Code, with contracts in `CLAUDE.md` and branches `claude/<ID>-descricao`. KZ-E00-T16 is done: CI runs i18n and Prisma formatting, and coverage covers all of `src/`. KZ-E00-T13 and KZ-E00-T14 are `READY`. None of them replaces the active task without a decision from the owner.

The [operational log](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/worklog/index.md) records sessions; its states do not replace the canonical roadmap status.

The [next schedule tasks before drag and drop](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/AJUSTES-DA-AGENDA.md#próximas-tarefas-antes-do-drag-and-drop) are recorded with acceptance criteria.
