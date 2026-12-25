# Active task

- **Task:** [PB-E02-T02](epics/E02-shared-standards/T02-define-stack-profiles.md)
- **Status:** IN_PROGRESS
- **Branch:** `codex/PB-E02-T02-define-stack-profiles`
- **Main input:** `standards/INVENTORY.md`
- **Next action:** Reconcile the inventory with the Kaizen and Suna architecture sources and draft both stack profiles.

- **Task:** [PB-E05-T10](epics/E05-delivery-pipeline/T10-apply-pilot-findings.md) — Apply the findings of the pilot delivery
- **Status:** IN_PROGRESS
- **Branch:** `claude/PB-E05-T10-apply-pilot-findings`
- **Main input:** `docs/agents/delivery-pipeline.md`
- **Next action:** write the pilot document and correct the affected skills and `scripts/delivery-state.mjs`.

## Resumption and parallel work

- 2026-12-25: PB-E02-T16 done (PR #160, `4c628dd`); `reuse-components` runs before any interface code, and the first delivery with its table is Kaizen PR #144.
- 2026-12-24: PB-E03-T16 done (PR #151, `6716c9d`); the viewer uses `@fradelli/ui@0.10.0` from public npm.
- 2026-12-22: PB-E01 is done; SU-E00-T01 merged ([PR #90](https://github.com/fradelli/nextjs-suna-app/pull/90), `1c83ca7`) and points the Suna frontend to the playbook.
- 2026-12-22: PB-E01-T03 done (PRs #133 and #136, `9942d3d`); `projects/suna/` holds epics SU-E04 to SU-E15. Every PB-E01 task is done; the epic stays open until SU-E00-T01 points the Suna frontend to the playbook.
- 2026-12-21: PB-E01-T03 promoted by the owner and started on Claude on `claude/PB-E01-T03-create-suna-roadmap`; PB-E01 moves to IN_PROGRESS.
- 2026-12-21: PB-E00-T03 done (PR #123, `1cf5a24`); 79 approved Suna rules live in `projects/suna/business-rules/`, and PB-E00 is done. SU-E00-T06 still waits for SU-E00-T01.
- 2026-12-15: PB-E00-T03 started on Claude on `claude/PB-E00-T03-publish-suna-business-rules`; the epic PB-E00 moves from BLOCKED to IN_PROGRESS.

- 2026-12-12: PB-E02-T11 closed after verifying the standard and its index link in [PR #110](https://github.com/fradelli/playbook/pull/110), merged as `a70c604`.
- 2026-12-11: PB-E05-T16 done (PR #115, `80ff6b4`); React reviews use the shared checklist when changes affect the UI or behavior that supports it.
- 2026-12-10: PB-E05-T09 done (PR #113, `769c123`); `fradelli` resumes from the state reader, which now ignores planning branches, sends unverified pull requests to Verify, and reads class stage outputs. KZ-E00-T27 has no open dependency and stays PLANNED pending refinement and owner promotion; its Codex scope is an open decision.
- 2026-12-10: PB-E05-T09 started on Claude on `claude/PB-E05-T09-fix-resume-routing`.
- 2026-12-10: PB-E05-T06 done (PR #112, `3f6e7e4`); `write-tests` and `write-documentation` are available. The next READY candidates are PB-E02-T11 (P1, merged in PR #110 and waiting for its closure) and PB-E05-T09 (P2).
- 2026-12-10: PB-E05-T06 started on Claude on `claude/PB-E05-T06-create-test-and-documentation-skills`; PR #109 no longer holds the skill catalog.
- 2026-12-10: PB-E05-T09 is READY (P2) by the owner's decision; PR #111 (`56ef498`) recorded the three routing gaps of the state reader.
- 2026-12-10: PB-E05-T07 done (PR #109, `8392c46`); `write-changelog` and `open-pull-request` describe only the committed final diff.
- 2026-12-10: PB-E05-T15 done (PR #106, `e1db372`); the fast track and the main checkout sync after a playbook merge are in the rules, `update-roadmap`, and `finish-task`.
- 2026-12-10: PB-E05-T08 done (PR #103, `e7ead51`); independent review covers rules, acceptance criteria, and risk. The criterion on secret values waits for a review run on a planted secret.
- 2026-12-10: PB-E05-T14 done (PR #108, `5ed906e`); backend mapping and migration planning were validated on the Suna catalog.
- 2026-12-10: PB-E03-T19 done (PRs #101 and #102, `d1b17c2`); viewer tooltips use a lighter glass background, solid for reduced transparency, and DS-E02-T13 lists a glass option on `Tooltip`.
- 2026-12-08: PB-E03-T06 done (PRs #52 and #54); the maintainer confirmed access and live updates from a second computer on the local network.
- 2026-12-08: PB-E03-T18 done (PR #100, `54e493a`); the map shows epic progress, and the same pull request fixed the Documents rows, the dependency graph colors, and the viewer audit findings.
- 2026-12-06: PB-E03-T13 done (PR #96, `825282e`); PB-E03-T14 (P1) has no open dependency and remains PLANNED pending readiness and owner promotion.
- 2026-12-04: PB-E05-T05 done (PR #93, `1ae5a28`); PB-E05-T06 has no open dependency.
- 2026-12-03: PB-E05-T04 done (PR #92, `e6139d5`); PB-E05-T05 and PB-E05-T07 are READY.
- 2026-12-03: PB-E03-T17 done (PR #91, `e2ceea4`); Documents groups reference materials and exposes skill workflows and copyable prompts.
- 2026-12-03: PB-E03-T15 done (PRs #88 and #89, `36ed2e5`); DS-E02-T13 is READY and PB-E03-T16 waits for it.
- 2026-12-03: PB-E02-T09 done (PR #82, `dc5b974`); PB-E05-T08 and DS-E00-T12 are READY.
- 2026-12-03: PB-E05-T03 done (PR #83, `4454332`).
- 2026-12-03: PB-E03-T15 starts on Claude by the maintainer's request; one pull request creates and delivers it.
- 2026-12-03: PB-E03-T12 done (PRs #85, #86, and #87); the viewer home shows the four sections and a task panel copies the task prompt. PB-E03-T13 is READY.
- 2026-12-03: PB-E03-T08 done (PR #84); the viewer is React with `@fradelli/ui@0.9.0`. PB-E03-T12 starts on Claude by the maintainer's request.
- 2026-12-03: PB-E03-T11 done (PR #67); each task snapshot carries `prompt.intent` and `prompt.text`.
- 2026-12-02: DS-E02-T09 to DS-E02-T12 are done; PB-E03-T08 is READY. Start it on `@fradelli/ui@0.9.0`, published on public npm on 2026-12-02.
- 2026-12-02: PB-E05-T02 done (PR #73); `npm run skill:check` runs in CI. PB-E05-T03 and PB-E05-T04 are READY.
- 2026-12-01: PB-E05-T01 done (PR #72); PB-E05-T02 is READY.
- 2026-11-30: PB-E03-T10 done (PR #66); PB-E03-T11 is READY.
- 2026-11-30: PB-E03-T09 done (PR #65); PB-E03-T10 is READY.
- 2026-11-30: PB-E03-T07 done (PR #64); PB-E03-T09 starts. PB-E03-T08 still requires DS-E01-T06.
- 2026-11-29: PB-E02-T08 done (PR #59); branches start with `claude/` or `codex/`. KZ-E00-T24, SU-E00-T01, and SU-E00-T02 are READY.
- 2026-11-29: PB-E02-T01 done (PR #55); `standards/INVENTORY.md` gives class and target of each rule. The maintainer approved it on 2026-11-29 (PR #56); PB-E02-T02 is READY.
- 2026-11-28: PB-E03-T05 done (PR #53); the viewer draws its icons with Lucide.
- 2026-11-28: PB-E03-T04 done (PR #47); the viewer follows the design system tokens of a pinned release, and the weekly workflow was proven by hand.
- 2026-11-28: PB-E03-T03 done (PR #48); the viewer has the `Map` tab. The Kaizen phases and areas are approved for now and change in `projects/kaizen/OVERVIEW.md`.
- 2026-11-28: PB-E04-T02 done (PR #46); the viewer shows a `P0` badge, `P1` to `P3` labels, and orders tasks by priority. PB-E04 is done.
- 2026-11-28: PB-E02-T07 done (PR #42); deployed apps follow `standards/general/branches-and-releases.md`, and KZ-E00-T23 applies it in Kaizen.
- 2026-11-28: PB-E04-T01 done (PR #43); every open task has a priority `P0` to `P3`, and the next candidate follows it. Then [PB-E04-T02](epics/E04-task-priority/T02-show-priority-in-viewer.md).
- 2026-11-28: PB-E03-T02 done (PR #40); the viewer shows the Fradelli FDLL symbol and lockup, and `viewer/server.mjs` serves `.svg`.
- 2026-11-28: PB-E00-T07 done (PR #39); status changes stay local until the daily status commit (`status: <YYYY-MM-DD>`).
- 2026-11-28: PB-E00-T08 added the `/update-roadmap` skill (PR #34); use it for status and planning changes.
- 2026-11-24: PB-E03-T01 moved the roadmap viewer here (PR #32); run it with `npm run roadmap:view`.
- 2026-11-24: PB-E00-T06 removed the `IN_PROGRESS` limit (PR #31); the maintainer decides how many tasks run at once.
- 2026-11-24: PB-E00-T05 raised the limit to three `IN_PROGRESS` tasks per project, one `ACTIVE.md` block each (PR #29).
- 2026-11-24: PB-E01-T04 defined the [playbook integration standard](../../standards/general/playbook-integration.md) (PR #27); KZ-E00-T17 applies it in Kaizen.

- 2026-11-23: PB-E00-T01 created the playbook (PR #15), PB-E01-T01 imported the design system roadmap (PR #16), PB-E00-T04 added `npm run roadmap:check` (PR #17), PB-E00-T02 retired Jira (PR #18), PB-E01-T02 migrated the Kaizen roadmap (PR #19), PB-E02-T04 created the writing standard (PR #21), and PB-E02-T05 applied it to every open task (PR #22).
- Write every new or edited task following `standards/general/writing.md`; `roadmap:check` rejects open tasks that break its checked rules, and `scripts/writing-baseline.json` is empty.
- The Kaizen roadmap now lives in `projects/kaizen/`. Make Kaizen roadmap changes here; `roadmap/` in the Kaizen repository stays only until KZ-E00-T17 removes it.
