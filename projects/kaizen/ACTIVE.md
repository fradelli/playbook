# Active task

- **Task:** [KZ-E17-T01](epics/E17-google-sign-in-and-hosting/T01-decide-sign-in-and-hosting.md) — Define the hosting and domain requirements
- **Status:** IN_PROGRESS
- **Branch:** `claude/KZ-E17-T01-decide-sign-in-and-hosting`
- **Main input:** `fradelli/nextjs-kaizen-app: docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md`
- **Next action:** Check the merged hosting evidence from Kaizen PR #118 (`3185d04`) against the approved VPS and Cloudflare requirements and record the handoff addresses `https://appkaizen.com.br` and `https://preview.appkaizen.com.br`. KZ-E17-T02 uses the handoff to configure DNS and TLS.

- **Task:** [KZ-E10-T09](epics/E10-portfolio-visual-alignment/T09-complete-mira-adoption.md) — Complete the adoption of the Mira design system
- **Status:** IN_PROGRESS
- **Branch:** none; the next batch starts a new branch from `developer`
- **Main input:** `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md`
- **Next action:** after KZ-E06-T29 and KZ-E11-T04 merge, promote the deep-imported training components and share the session section; then reconcile the schedule CSS Modules with the Card recipe.

- **Task:** [KZ-E15-T04](epics/E15-accounts-and-csharp-api/T04-implement-sign-in-methods.md) — Implement magic link and Google sign-in
- **Status:** IN_PROGRESS
- **Branch:** `claude/KZ-E15-T04-sign-in-with-google`
- **Main input:** `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`, section "Accounts and sign-in methods"
- **Next action:** the owner reviews and merges dotnet-kaizen-api PR #4, with Google and the first owner, whose real check needs the local Google OAuth client from the owner.

## Resumption and parallel work

- 2027-01-02: KZ-E12-T43 done (Kaizen PRs #180, `4f3502a`, and #183, `3be8714`; planning in playbook PR #247). The migration `20270102010000_drop_schedule_history` deletes the old history of the schedule: back up the database and stop the app before it, and start only a build that includes it. KZ-E11-T09 and KZ-E12-T18 touch the same models and start from the updated `developer`.
- 2027-01-01: KZ-E06-T66 (Kaizen PR #179, `2599142`), KZ-E06-T67 (Kaizen PR #177, `0468006`), and KZ-E06-T68 (Kaizen PR #178, `9ff4d62`) done. KZ-E10-T17 has its first part in PR #177; the rest is in its Result. The migration `20270101010000_order_plans` must run before this version starts.
- 2026-12-31: KZ-E10-T15 done (Kaizen PR #173, `0060a3d`). KZ-E06-T66, KZ-E10-T16, KZ-E12-T37, and KZ-E12-T40 have no open dependency. The owner is answering the open points of KZ-E10-T16 in an interview, so do not start it yet.
- 2026-12-31: KZ-E06-T65 done (Kaizen PR #171, `186db16`). KZ-E06-T63 has no open dependency, and KZ-E06-T66 still waits for KZ-E10-T15. `ItemCard` already accepts the order and the actions that KZ-E06-T66 and KZ-E06-T40 need. The first test of `reuse-components` found corrections for the skill, which wait for the owner.
- 2026-12-31: KZ-E12-T42 done (Kaizen PR #168, `4550949`; planning in playbook PR #234). A Kaizen pull request that changes interface files needs `### Interface evidence` in its body, in the format of `docs/delivery/PULL-REQUEST-STANDARD.md`.
- 2026-12-31: KZ-E06-T54 done (Kaizen PR #170, `e6d1399`). KZ-E06-T63 still waits for KZ-E06-T65, and KZ-E10-T16 for KZ-E10-T15. By owner decision, KZ-E06-T65 comes next.
- 2026-12-31: KZ-E12-T36 done (Kaizen PR #169, `0fa3607`). KZ-E12-T10 and KZ-E12-T37 to KZ-E12-T40 still wait for their other dependencies.
- 2026-12-31: the owner started KZ-E06-T54 from `origin/developer` (`99f022c`).
- 2026-12-31: KZ-E06-T31 and KZ-E06-T50 done (Kaizen PR #161, `99f022c`). By owner decision, their open items moved to KZ-E06-T57 to KZ-E06-T62. KZ-E06-T54 has no open dependency and stays PLANNED until the owner promotes it.
- 2026-12-31: KZ-E06-T52 done (Kaizen PR #161, `99f022c`; planning in playbook PR #222). Its two migrations and `pnpm catalog:apply` must run before this version is used.
- 2026-12-31: KZ-E12-T41 done (Kaizen PR #162, `25924e7`; planning in playbook PR #223).
- 2026-12-29: KZ-E06-T49 done (Kaizen PR #160, `25e8533`; planning in playbook PR #210). The real workout routes and saving were not checked in the browser.
- 2026-12-28: KZ-E10-T14 done ([Kaizen PR #154](https://github.com/fradelli/nextjs-kaizen-app/pull/154), `29957e7`).
- 2026-12-28: KZ-E00, KZ-E06, KZ-E07, KZ-E09, KZ-E11, and KZ-E12 move to IN_PROGRESS, because the status of an epic follows its tasks.
- 2026-12-27: KZ-E00-T29 done (playbook PR #194, `2f37451`). The rules are in `business-rules/`, and `discrepancies.md` lists the decisions that wait for the owner. KZ-E00-T30 has no open dependency and stays PLANNED until the owner promotes it.
- 2026-12-27: KZ-E10-T12 done. The brand kit landed in [Kaizen PR #151](https://github.com/fradelli/nextjs-kaizen-app/pull/151), and the spacing follow-up landed in [PR #152](https://github.com/fradelli/nextjs-kaizen-app/pull/152).
- 2026-12-26: the magic link part of KZ-E15-T04 is merged (dotnet-kaizen-api PR #3, `dc5f1ea`). The task stays open.
- 2026-12-26: the owner started KZ-E15-T04 from the magic link, before the local Google OAuth client exists.
- 2026-12-26: KZ-E15-T03 done (dotnet-kaizen-api PR #2, `82692c5`). KZ-E15-T04 still needs the local Google OAuth client from the owner.
- 2026-12-26: the owner started KZ-E15-T03 from `develop` (`42e2ee1`).
- 2026-12-26: KZ-E15-T02 done (dotnet-kaizen-api PR #1, `42e2ee1`). KZ-E15-T03 has no open dependency and stays PLANNED until the owner promotes it.
- 2026-12-26: the owner started KZ-E15-T02. `fradelli/dotnet-kaizen-api` has `develop` (default) and `main`, with one starting commit.
- 2026-12-26: KZ-E15-T01 done (Kaizen PR #149, `ecbb632`; tasks aligned in playbook PR #175, `c52731a`). `fradelli/dotnet-kaizen-api` exists and is empty, so KZ-E15-T02 has no open dependency and stays PLANNED until the owner promotes it. KZ-E17-T06 and KZ-E16-T01 have no open dependency either.
- 2026-12-26: KZ-E12-T31 done (Kaizen PR #150, `82d9d80`; planning in playbook PR #174). The interface says "Programa" and uses `/programs`; KZ-E06-T31 still quotes the old texts and address.
- 2026-12-26: KZ-E15-T01 started on `claude/KZ-E15-T01-define-csharp-api-architecture` from `origin/developer` (`6d60d8e`); the documentation and whitespace baseline passed.
- 2026-12-25: KZ-E17-T07 done (Kaizen PR #148, `6d60d8e`; planning in playbook PR #172). KZ-E17-T04 still waits for KZ-E17-T03.
- 2026-12-25: KZ-E00-T31 done (Kaizen PR #147, `f7ac104`); a `tooling` change runs `pnpm lint` and `pnpm structure:check` before its pull request.
- 2026-12-25: KZ-E06-T32 done (Kaizen PR #146, `1fb5944`; planning in playbook PR #165). Its migration `20261225010000_hide_deleted_plans` must be applied with `pnpm db:deploy` before this version is used.
- 2026-12-25: KZ-E12-T22 done (Kaizen PR #145, `cadc63a`; planning in playbook PR #161). `pnpm structure:check` rejects every import between layers that the architecture table does not list; `ui` may import `domain`.
- 2026-12-25: KZ-E12-T30 done (Kaizen PR #144, `6c57c5d`; planning in playbook PR #159). Both plan lists use the shared `PlanList`; KZ-E06-T32 adds deleting to it.
- 2026-12-24: KZ-E05-T10 done (Kaizen PR #143, `539c2e7`; planning in playbook PR #157). A migration that creates a table must also add a synthetic record to the backup check, or `Backup restore` fails.
- 2026-12-24: KZ-E10-T11 done (Kaizen PR #142, `a9a7ebf`); Kaizen uses `@fradelli/ui@0.10.0`.
- 2026-12-24: KZ-E06-T39 done (Kaizen PR #141, `62a7f7c`; planning in playbook PR #153). Its migration `20261224010000_allow_untimed_mobility_completion` must be applied with `pnpm db:deploy` before this version is used.
- 2026-12-24: KZ-E12-T29 done (Kaizen PR #140, `62dce42`; planning in playbook PR #152).
- 2026-12-24: KZ-E11-T12 done (Kaizen PR #134, `03f0511`; planning in playbook PR #146). KZ-E11-T09 to KZ-E11-T11 were planned later, in playbook PR #185 (`38c0215`).
- 2026-12-23: KZ-E17-T08, KZ-E17-T09, KZ-E07-T06, KZ-E07-T01, KZ-E07-T02, and KZ-E07-T03 done (Kaizen PRs #133 and #135 to #139, `cfc6e2d`; planning in playbook PR #145). KZ-E17-T07 stays open: its map is still a draft. The three migrations have not been applied to a real database.
- 2026-12-23: KZ-E06-T38 done (Kaizen PR #132, `d91372e`; planning in playbook PR #143). KZ-E10-T09 also works on the schedule and training components, so its next batch starts from the updated `developer`.
- 2026-12-22: KZ-E06-T37 done (Kaizen PR #131, `23b420e`; planning in playbook PR #142). The nutrition branches (KZ-E17-T08, KZ-E17-T09, KZ-E07-T06, KZ-E07-T01 to KZ-E07-T03) change some of the same files and need to update from `developer`.
- 2026-12-22: KZ-E06-T36 done (Kaizen PR #129, `84cceee`; planning in playbook PR #130). KZ-E17-T08 changes the same training files and needs to update from `developer`.
- 2026-12-22: KZ-E12-T27 done (Kaizen PR #130, `dffdc50`; planning in playbook PR #138); the override moves `mysql2` to 3.26.7 and `developer` passes the dependency audit again. Kaizen PRs #127, #128, and #129 pass it too after being updated from `developer`.
- 2026-12-21: KZ-E17-T07 started on `claude/KZ-E17-T07-map-account-data` from `origin/developer` (`7433cbd`); the documentation and whitespace baseline passed. The map is drafted and waits for the owner.
- 2026-12-20: the owner bought `appkaizen.com.br` and chose a VPS to host Kaizen, instead of Vercel. The planning change is on `claude/KZ-E17-T02-host-on-vps`.
- 2026-12-17: KZ-E12-T24 done (Kaizen PR #126, `c7ec74f`); `developer` passes the dependency audit again. KZ-E06-T29 merged (Kaizen PR #124, `7433cbd`); its reduced scope and the four tasks split from it go through a playbook pull request before it is closed.
- 2026-12-16: KZ-E11-T04 done (Kaizen PR #123, `ee3177f`); KZ-E11 has no READY task left. KZ-E12-T01 done (Kaizen PR #121, `16eb136`); KZ-E12-T21 has no open dependency and stays PLANNED pending owner promotion. KZ-E12-T23 cancelled: Kaizen PR #122 fixed `semver` first, and its PR #125 was closed.
- 2026-12-14: KZ-E06-T30 done (Kaizen PR #120, `6e72ca3`); its index row was left READY until 2026-12-17.
- 2026-12-16: KZ-E11-T04 opened as [Kaizen PR #123](https://github.com/fradelli/nextjs-kaizen-app/pull/123) (head `48fa556`). PR CI passes except the dependency audit, which fails on the `semver` advisory that KZ-E12-T23 remediates.
- 2026-12-15: KZ-E11-T04 started on `claude/KZ-E11-T04-edit-individual-reservations` from `origin/developer` (`6e72ca3`), in parallel with KZ-E06-T29 and KZ-E12-T01.
- 2026-12-16: KZ-E10-T09 plan screen batch merged ([Kaizen PR #122](https://github.com/fradelli/nextjs-kaizen-app/pull/122), `4cb1d8e`; planning in playbook PR #124). It also pins `semver` 6.x to 6.3.2, which unblocks the required dependency audit for the other open pull requests once they update from `developer`.
- 2026-12-15: KZ-E10-T09 resumed on `claude/KZ-E10-T09-standardize-screens` from `origin/developer` (`6e72ca3`), with the screen standardization the owner approved on 2026-12-15. KZ-E06-T29 runs in parallel and touches the same plan pages.
- 2026-12-14: KZ-E17-T01 decision approved by the owner and opened as Kaizen PR #118 (`74c09b9`). The Kaizen domain is not bought yet, so the addresses are fixed relative to it; `CSHARP-API-AND-AUTHENTICATION.md` never existed, so nothing was marked deferred.
- 2026-12-13: KZ-E17-T01 started on `claude/KZ-E17-T01-decide-sign-in-and-hosting` from `origin/developer` (`22103b1`); the documentation and whitespace baseline passed.
- 2026-12-11: KZ-E00-T25 done ([Kaizen PR #117](https://github.com/fradelli/nextjs-kaizen-app/pull/117), `22103b1`). The Windows commit fixtures passed, independent review found no blockers, and all seven CI jobs passed.

- 2026-12-11: KZ-E00-T27 done (Kaizen PR #116, `2cf7a19`); fresh Claude Code and Codex sessions dispatched the native Fradelli agent and reported the same task state.
- 2026-12-11: KZ-E00-T27 started on `codex/KZ-E00-T27-add-repository-map` from `9ab7750`. The documentation and whitespace baseline passed. The project checker reports the missing map and agent entries that this task delivers.
- 2026-12-11: KZ-E00-T24 done (Kaizen PR #115, `9ab7750`); pull request governance accepts Codex task branches. The owner authorized starting KZ-E00-T27 after the merge.
- 2026-12-11: KZ-E00-T27 stays READY pending a delivery route that accepts Codex branches. Kaizen CI on `a9838d4` accepts only `claude/`; KZ-E00-T24 owns the validator change.
- 2026-12-11: KZ-E10-T10 done (Kaizen PR #114, `a9838d4`); Playbook PR #107 registered DS-E02-T14 to DS-E02-T16. The owner selected KZ-E00-T27 for the next start.
- 2026-12-10: KZ-E10-T10 independent review of Kaizen PR #114: changes needed, one major (the PR said the design system tasks were registered) and one minor (stale CI cache comment). Fixed: the owner set `P3`, playbook PR #107 proposes DS-E02-T14 to T16, the comment was fixed in `92ea8c7`, and PR CI passed on it.
- 2026-12-10: KZ-E10-T10 opened as Kaizen PR #114 (head `8ee61ba`): `@fradelli/ui` 0.9.0 from public npm, no registry token in CI, close labels, and the four CSS findings settled. PR CI and local `pnpm run ci` passed; desktop and mobile Chromium checks passed on a throwaway database.
- 2026-12-10: KZ-E10-T10 started on `claude/KZ-E10-T10-install-published-ui-release` from `origin/developer` (`be4fc44`); `pnpm run ci` passed at the baseline with the local test database.
- 2026-12-10: KZ-E00-T26 resumed by the owner. Its 2026-11-29 work was never committed; it is redone from the current `developer`.
- 2026-12-10: KZ-E06-T28 done (Kaizen PR #112, `a4439f0`); KZ-E06-T29 has no open dependency and remains PLANNED pending owner promotion.
- 2026-12-10: KZ-E06-T28 pushed and opened as Kaizen PR #112 (head `efe6437`). The workout order on the plan page follows the planning default, main workouts then warm-ups. `pnpm run ci` passed in parts (736 unit and 93 integration tests, build, audit), and the manual journey passed on a throwaway database, including the start dialog, the 11:15 rounding, the chosen warm-up, and no duplicate on a second start.
- 2026-12-04: KZ-E06-T28 implemented and verified on `3ddb28b` (not pushed): `pnpm run ci` passed with `database-test`, and the journey matched all 7 workouts and 42 exercises of the imported plan, apart from the workout order. Waiting for the owner to choose the order before the pull request.
- 2026-12-04: KZ-E06-T28 started on `claude/KZ-E06-T28-show-active-training-plan-on-plans-page` from `origin/developer` (`f2ef474`); every local baseline gate passed, and integration tests need a local test database.
- 2026-12-04: KZ-E13-T02 done (Kaizen PR #108, `f2ef474`). The owner skipped the device tests and merged it as it was; they stay with KZ-E08-T01. KZ-E13 is done. Every dependency of KZ-E14-T03 is now done; it stays PLANNED until the owner promotes it.
- 2026-12-04: KZ-E13-T02 refined with the owner's decisions (playbook PR #95: no real-device check, no service worker; device checks move to KZ-E08-T01) and started on `claude/KZ-E13-T02-show-install-hint-on-mobile`.
- 2026-12-04: KZ-E06-T27 done (Kaizen PR #107, `94302c7`); its manual journey also closed KZ-E06-T23.
- 2026-12-04: KZ-E06-T27 planned with P1 (playbook PR #94): a completion checkbox replaces the record button and the execution window loses its lower limit. KZ-E06-T23 depends on it and waits for its manual journey. The owner promoted KZ-E06-T27 to READY on 2026-12-04, and it started the same day.
- 2026-12-03: KZ-E12-T02 done (PR #105, `51043af`); KZ-E12-T12 is READY.
- 2026-12-03: KZ-E06-T23 manual journey failed: a timed practice without a warm-up has no record action in the schedule grid (see its `Result`). The fix waits for a task; the plan for KZ-E11-T09 to KZ-E11-T11 was published on 2026-12-26 in playbook PR #185 (`38c0215`).
- 2026-12-03: KZ-E12-T02 made READY and started by owner decision, in parallel with other work.
- 2026-12-03: KZ-E13-T02 is the next P0 candidate. Before it starts, the owner decides the test surface (there is no deployed HTTPS site until KZ-E08-T01), the 30-day dismissal, the steps for other iOS browsers, and when the card appears; then `refine-task` updates the task.
- 2026-12-03: KZ-E13-T01 done (PR #101, `63fb62b`; owner checked the tab in Chrome and Safari and the maskable.app preview); KZ-E13-T02 is READY.
- 2026-12-03: KZ-E14-T02 done (playbook PR #69, `669d1bc`); KZ-E14-T06 to KZ-E14-T11 wait for KZ-E14-T03, which waits for KZ-E13-T02.
- 2026-11-30: KZ-E14-T01 done (PR #104, `eeb0bbf`).
- 2026-11-30: KZ-E11-T03 and KZ-E11-T05 done (PR #102, `95639a6`); KZ-E11-T04 is READY. Physical iOS and Android checks remain open.
- 2026-11-29: PR #101 (`63fb62b`) merged for KZ-E13-T01, which stays open for the visual checks.
- 2026-11-24: KZ-E00-T13 done (PR #100, `1ff0949`); the `scripts/` reorganization moved to KZ-E00-T19 (playbook PR #33).
- 2026-11-24: KZ-E00-T17 done (PR #98, `67443f0`). Kaizen has no local roadmap; its CI validates `KZ-` IDs against this index.

- KZ-E10-T09 paused on 2026-11-24 by owner decision, back to `READY`, so that KZ-E00-T17 can run first. To resume: review the package in `docs/plans/design-system/AJUSTES-DO-EXECUTOR-MIRA.md` and continue the Mira migration backlog. The executor and dialog package was authorized on 2026-11-13; warm-ups are excluded from the summary, and load is unilateral per side.

- Reorganization baseline: `27536ef`, the schedule integration from PR #86; the local history also records the Mira integration in `b37c215` from PR #84. This does not automatically close KZ-E10-T09 or prove a design system release or production.
- KZ-E00-T08 to KZ-E00-T11 were integrated into `developer` by PRs #87 to #90 (up to `e0834f3`): documentation organization and standardization, and the [local roadmap view](epics/E00-repository-governance/T11-apply-design-system-to-roadmap-view.md), opened with `pnpm roadmap:view`. The documentation reorganization does not start the drag and drop implementation.
- `@fradelli/ui` comes from the local package `vendor/fradelli-ui-mira-table-progress.tgz`, built from design system commit `698b828`; its `dist/` is identical to the published `0.7.0`. KZ-E10-T10, now `READY`, replaces it with `0.9.0` from public npm.
- Own roadmap app and multi-project hub: a proposal with no registered task or plan. Do not start without an approved task.
- KZ-E06-T26 keeps the original commits and results in the task itself. Do not repeat the implementation from the old checkpoints.
- The [drag and drop](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/AGENDA-DRAG-AND-DROP.md) plan is linked to [KZ-E11](epics/E11-schedule-evolution/README.md), without starting its execution. The [documentation reorganization](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/REORGANIZATION-2026-11.md) preserves existing statuses and dependencies.
- KZ-E06-T14: virtual keyboard and safe area on a physical device pending.
- KZ-E06-T22 and KZ-E06-T25 remain done; see their respective tasks for details.
- Technical audit of 2026-11-23 on `developer` (`364c71f`) recorded as KZ-E00-T12 to KZ-E00-T16 and in [KZ-E12](epics/E12-code-health/README.md). KZ-E00-T12 is done: the supported agent is now Claude Code, with contracts in `CLAUDE.md` and branches `claude/<ID>-descricao`. KZ-E00-T16 is done: CI runs i18n and Prisma formatting, and coverage covers all of `src/`. KZ-E00-T13 and KZ-E00-T14 are `READY`. None of them replaces the active task without a decision from the owner.

The [operational log](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/worklog/index.md) records sessions; its states do not replace the canonical roadmap status.

The [next schedule tasks before drag and drop](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/plans/agenda/AJUSTES-DA-AGENDA.md#próximas-tarefas-antes-do-drag-and-drop) are recorded with acceptance criteria.
