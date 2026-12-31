# Active task

- **Task:** [DS-E02-T13](epics/E02-component-quality/T13-collect-roadmap-viewer-improvements.md)
- **Status:** BLOCKED
- **Branch:** none; PR #44 is merged
- **Main input:** `Decisions` and `Result` of the task
- **Next action:** `0.10.0` is on public npm since 2026-12-24. The maintainer decides the rose Cancelled tone and the urgent P0 variant; then close the task.

- **Task:** [DS-E01-T08](epics/E01-package-contract/T08-publish-to-npm-without-token.md)
- **Status:** IN_PROGRESS
- **Branch:** none; PR #52 is merged
- **Main input:** `Result` of the task
- **Next action:** The owner deletes the `NPM_PUBLIC_PUBLISH_TOKEN` secret and revokes the old token on npm; then close the task.

## Resumption and parallel work

- 2026-12-30: DS-E02-T25 done (PR #66, `c994b03`) and DS-E00-T15 done (PR #67, `699b781`). `0.14.1` is on GitHub Packages and public npm (PR #68, `db27690`). KZ-E10-T15 can install it from 2026-12-31 at 22:55 in Brasília and still waits for KZ-E06-T31.
- 2026-12-30: DS-E02-T03 done (PR #64, `a947c3c`). `0.14.0` is on GitHub Packages and public npm (PR #65, `4c0e21a`), and the board and the viewer use it.
- 2026-12-29: DS-E00-T04 done (PR #61, `f267fbf`) and DS-E00-T09 done (PR #62, `0f51f8e`). DS-E00-T05 and DS-E01-T05 are READY.
- 2026-12-29: DS-E02-T03 delivered the theme (PR #59, `b5df465`). It stays READY for the CSS layers.
- 2026-12-29: `0.13.0` is on GitHub Packages and public npm (PR #63, `0eef3fc`). The anonymous install check of the run failed because npm served the version about 90 seconds after its last attempt; a later anonymous install resolved `0.13.0`.
- 2026-12-28: DS-E00, DS-E02, and DS-E04 move to IN_PROGRESS, because the status of an epic follows its tasks. DS-E00-T03 has its result.
- 2026-12-26: DS-E02-T23 done (PR #55, `3b0d860`; playbook PR #180). The Select stories wait for the Select to reopen, so `Inside Dialog` no longer fails at random.
- 2026-12-26: DS-E02-T22 done (PR #53, `cb83dd0`; playbook PR #179) and published as `0.11.0`. The 17 category colors have a decorative `vivid` shade that components do not use.
- 2026-12-24: DS-E01-T08 published `0.10.0` on public npm without a stored token (PR #52, `82cc053`). It stays open until the owner removes the old token.
- 2026-12-22: DS-E02-T13 delivered the four accepted items (PR #44, `da7ece1`): lilac badge, glass Tooltip surface, `InfoButton`, and `Prose`. It is BLOCKED on the release and on two open decisions.
- 2026-12-22: DS-E02-T20 and DS-E02-T04 done (PR #43, `b1b5ed1`; playbook PR #135). Seventeen category colors share six shades; coral, lime, indigo, and magenta have no role yet.
- 2026-12-21: DS-E02-T19 done (PR #41, `3f2054a`; playbook PR #131). Primary and focus ring use the light neutral; the Accordion focus outline is drawn inward. Version PR #42 waits for the maintainer.
- 2026-12-21: DS-E00-T14 done (PR #40, `37f11d4`; playbook PR #129). `vite` 8.3.7 and `parse5` 8.1.1 clear the critical and high audit failures; DS-E00-T09 keeps the 12 moderate advisories.
- 2026-12-03: DS-E00-T12 is READY, because PB-E02-T09 is done.
- 2026-12-03: DS-E04-T03 done; `0.8.0` was the corrective release (playbook PR #80). KZ-E10-T10 is READY and installs `0.9.0`.
- 2026-12-02: DS-E01-T07 done (PR #39, `d98a538`). The next public npm release is the first run of the new job.
- 2026-12-02: DS-E01-T07 planned (playbook PR #79) and started; the fix is in PR #39.
- 2026-12-02: PR #36 published 0.9.0 with DS-E02-T09 to DS-E02-T12: GitHub Packages from the push, public npm from a manual Release run. Public npm never received 0.8.1. The run's anonymous install check failed because it ran before npm served the version; a later anonymous install resolved 0.9.0 with integrity.
- 2026-12-02: DS-E02-T11 done (PR #38, `08c2394`). The four PB-E03-T08 prerequisites are merged; PR #36 publishes them.

- 2026-12-02: DS-E02-T10 done (PR #37, `2daa348`); DS-E02-T11 starts.

- 2026-12-02: DS-E02-T10 starts.

- 2026-12-02: DS-E02-T09 done (PR #33, `fc6ead4`) and DS-E02-T12 done (PR #34, `0c0f3a8`). DS-E02-T10 is READY. PR #32 published 0.8.1; version PR #36 prepares 0.9.0.

- 2026-12-02: `fradelli/design-system` PR #35 (`238e01a`) refreshed `ws` to 8.23.1 under DS-E00-T09 and cleared the `high` audit failure (GHSA-37g9-w4hg-h9qr) that blocked PRs #33 and #34. DS-E00-T09 stays READY for the `moderate` gate and its 11 remaining advisories.

- 2026-12-01: PR #75 refined DS-E02-T09 to DS-E02-T12. DS-E02-T09 and DS-E02-T12 start in parallel; they own different files. DS-E04-T03 stays READY.

- 2026-12-01: DS-E01-T06 done. Public npm serves `@fradelli/ui@0.8.0` under MIT. A clean anonymous install passed and recorded the public registry URL and integrity in the lockfile. PB-E03-T08 is READY.

- 2026-11-28: DS-E00-T11 done (PR #27); the version PR CI now starts on its own with the `fradelli-release` App token.
- 2026-11-24: DS-E02-T02 done in `fradelli/design-system` PR #28 (`ca10a01`). DS-E00-T11 merged in PR #27; it closes once the maintainer sets up the release GitHub App and a CI run starts on its own on the version PR.
- 2026-11-24: DS-E01-T01 done in `fradelli/design-system` PR #26 (`96d9587`).
- Imported on 2026-11-23 from the untracked `roadmap/` of a local `fradelli/design-system` clone (audit at `145bb6e`). Statuses were kept as in the source; "Sandicts" was renamed to "Suna".
- DS-E00-T01 finished in the playbook form and DS-E00-T07 was cancelled in favor of PB-E00-T04, both on 2026-11-23 by the maintainer.
- DS-E00-T03 and DS-E00-T08 finished together in `fradelli/design-system` PR #23 (`9912651`).
- DS-E02-T01 finished in `fradelli/design-system` PR #24 (`3620791`).
- Corrective release path, decided on 2026-11-23 by the maintainer: DS-E02-T01, DS-E01-T01, and DS-E02-T02, then the release task proposed in `fradelli/playbook` PR #24.
- Kaizen consumes the exact published version through KZ-E10-T09 once the corrective release is out.
