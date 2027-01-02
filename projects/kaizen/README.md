# Kaizen roadmap

Canonical status of every `KZ-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md). [Overview by area](OVERVIEW.md).

Approved product behavior: [Kaizen business rules](business-rules/README.md).

Migrated on 2026-11-23 by [PB-E01-T02](../playbook/epics/E01-project-migration/T02-migrate-kaizen-roadmap.md) from `fradelli/nextjs-kaizen-app: roadmap/`, translated from Portuguese. Statuses are kept as in the source. Plans by subject stay in the Kaizen repository (`docs/plans/`); they complement tasks and never hold status.

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| KZ-E00 | IN_PROGRESS | [Repository governance](epics/E00-repository-governance/README.md) | Public repository governed, context optimized for Claude, and traceable legacy |
| KZ-E01 | DONE | [Training data migration](epics/E01-training-data-migration/README.md) | Training foundation migrated and validated |
| KZ-E02 | DONE | [Nutrition data migration](epics/E02-nutrition-data-migration/README.md) | Nutrition plan reviewed, versioned, and validated |
| KZ-E03 | DONE | [Product and architecture](epics/E03-product-and-architecture/README.md) | P0, architecture, and implementation guide approved |
| KZ-E04 | DONE | [Next.js foundation](epics/E04-nextjs-foundation/README.md) | Minimal application with gates and the shared design system |
| KZ-E05 | DONE | [Database, import, and access](epics/E05-database-and-import/README.md) | Sound persistence and import; access deferred by explicit decision |
| KZ-E06 | IN_PROGRESS | [Training execution](epics/E06-training-execution/README.md) | Usable training lookup and recording |
| KZ-E07 | IN_PROGRESS | [Nutrition execution](epics/E07-nutrition-execution/README.md) | Usable nutrition lookup and recording |
| KZ-E08 | PLANNED | [Personal release](epics/E08-personal-release/README.md) | Local, preview, and production verified |
| KZ-E09 | IN_PROGRESS | [Future evolution](epics/E09-future-evolution/README.md) | Backlog after the personal MVP |
| KZ-E10 | IN_PROGRESS | [Visual alignment with the portfolio](epics/E10-portfolio-visual-alignment/README.md) | Historical base delivered; Mira adoption being completed |
| KZ-E11 | IN_PROGRESS | [Schedule evolution](epics/E11-schedule-evolution/README.md) | Validate the integrated base and evolve interactions while preserving history |
| KZ-E12 | IN_PROGRESS | [Technical code health](epics/E12-code-health/README.md) | Code aligned with the architecture after the technical audit |
| KZ-E13 | DONE | [Installable web app](epics/E13-installable-web-app/README.md) | Transparent browser icon and a mobile hint to add Kaizen to the home screen |
| KZ-E14 | IN_PROGRESS | [Progressive web app](epics/E14-progressive-web-app/README.md) | Installed Kaizen works offline as its offline map allows and sends workout reminders |
| KZ-E15 | IN_PROGRESS | [Accounts and C# API](epics/E15-accounts-and-csharp-api/README.md) | The C# API owns the first authentication release and verified signup |
| KZ-E16 | PLANNED | [Backend migration to C#](epics/E16-backend-migration/README.md) | Every area reads and writes through the C# API |
| KZ-E17 | IN_PROGRESS | [Web sign-in and hosting](epics/E17-google-sign-in-and-hosting/README.md) | The web app consumes C# sessions and limits access to the person's workspace |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| KZ-E00-T01 | DONE | — | [Initialize repository and branches](epics/E00-repository-governance/T01-initialize-repository-and-branches.md) | — |
| KZ-E00-T02 | CANCELLED | — | [Make the repository private](epics/E00-repository-governance/T02-make-repository-private.md) | — |
| KZ-E00-T03 | DONE | — | [Create root contract](epics/E00-repository-governance/T03-create-root-contract.md) | KZ-E00-T01 |
| KZ-E00-T04 | DONE | — | [Create roadmap system](epics/E00-repository-governance/T04-create-roadmap-system.md) | KZ-E00-T03 |
| KZ-E00-T05 | DONE | — | [Register legacy provenance](epics/E00-repository-governance/T05-register-legacy-provenance.md) | KZ-E00-T04, KZ-E00-T06 |
| KZ-E00-T06 | DONE | — | [Adapt PR and CI/CD governance](epics/E00-repository-governance/T06-adapt-delivery-governance.md) | KZ-E00-T04 |
| KZ-E00-T07 | DONE | — | [Optimize context and clean up pre-MVP dependencies](epics/E00-repository-governance/T07-optimize-agent-context.md) | KZ-E03-T05 |
| KZ-E00-T08 | DONE | — | [Consolidate documentation and Codex context](epics/E00-repository-governance/T08-consolidate-documentation.md) | KZ-E00-T07 |
| KZ-E00-T09 | DONE | — | [Standardize existing documentation](epics/E00-repository-governance/T09-standardize-documentation.md) | KZ-E00-T08 |
| KZ-E00-T10 | DONE | — | [Create the local roadmap view](epics/E00-repository-governance/T10-create-local-roadmap-view.md) | KZ-E00-T09 |
| KZ-E00-T11 | DONE | — | [Apply the design system to the roadmap view](epics/E00-repository-governance/T11-apply-design-system-to-roadmap-view.md) | KZ-E00-T10 |
| KZ-E00-T12 | DONE | — | [Migrate agent governance from Codex to Claude](epics/E00-repository-governance/T12-migrate-agent-governance-to-claude.md) | — |
| KZ-E00-T13 | DONE | — | [Remove unused artifacts and files from the repository](epics/E00-repository-governance/T13-remove-unused-repository-artifacts.md) | KZ-E00-T12 |
| KZ-E00-T14 | READY | P2 | [Analyze the documentation for use by Claude](epics/E00-repository-governance/T14-analyze-documentation-for-claude.md) | KZ-E00-T12 |
| KZ-E00-T15 | PLANNED | P2 | [Apply the approved documentation reorganization](epics/E00-repository-governance/T15-apply-approved-documentation-reorganization.md) | KZ-E00-T14 |
| KZ-E00-T16 | DONE | — | [Strengthen the CI gates](epics/E00-repository-governance/T16-strengthen-ci-gates.md) | — |
| KZ-E00-T17 | DONE | — | [Point the repository to the playbook](epics/E00-repository-governance/T17-point-repository-to-playbook.md) | PB-E01-T02, PB-E01-T04 |
| KZ-E00-T18 | READY | P1 | [Adopt the English-only rule](epics/E00-repository-governance/T18-adopt-english-only-rule.md) | KZ-E00-T17 |
| KZ-E00-T19 | PLANNED | P2 | [Reorganize the scripts folder by purpose](epics/E00-repository-governance/T19-reorganize-scripts-by-purpose.md) | KZ-E00-T13, KZ-E00-T18 |
| KZ-E00-T20 | PLANNED | P2 | [Make the local CI command match the remote CI](epics/E00-repository-governance/T20-make-local-ci-match-remote.md) | — |
| KZ-E00-T21 | PLANNED | P2 | [Run CI after merges to the long-lived branches](epics/E00-repository-governance/T21-run-ci-after-merge.md) | KZ-E00-T23 |
| KZ-E00-T22 | PLANNED | P3 | [Extract the repeated CI setup into a composite action](epics/E00-repository-governance/T22-extract-ci-setup-action.md) | KZ-E00-T21 |
| KZ-E00-T23 | PLANNED | P2 | [Adopt the develop and main release flow](epics/E00-repository-governance/T23-adopt-develop-and-main-release-flow.md) | PB-E02-T07, Maintainer points the preview and production deployments to the new branches |
| KZ-E00-T24 | DONE | — | [Accept Codex branches in the governance check](epics/E00-repository-governance/T24-accept-codex-branches.md) | PB-E02-T08 |
| KZ-E00-T25 | DONE | — | [Add the pre-commit code gate](epics/E00-repository-governance/T25-add-pre-commit-gate.md) | — |
| KZ-E00-T26 | DONE | — | [Remove the manual input templates](epics/E00-repository-governance/T26-remove-manual-input-templates.md) | — |
| KZ-E00-T27 | DONE | — | [Add the repository map and the delivery entry points](epics/E00-repository-governance/T27-add-repository-map-and-delivery-entry-points.md) | PB-E05-T09 |
| KZ-E00-T28 | READY | P1 | [Update the local playbook path](epics/E00-repository-governance/T28-update-local-playbook-path.md) | — |
| KZ-E00-T29 | DONE | — | [Publish the approved Kaizen business rules in the playbook](epics/E00-repository-governance/T29-publish-kaizen-business-rules.md) | PB-E00-T03 |
| KZ-E00-T30 | PLANNED | P1 | [Link Kaizen to the playbook business rules](epics/E00-repository-governance/T30-link-kaizen-to-business-rules.md) | KZ-E00-T29 |
| KZ-E00-T31 | DONE | — | [Require the lint and structure gates for tooling changes](epics/E00-repository-governance/T31-require-lint-and-structure-gates-for-tooling.md) | — |
| KZ-E01-T01 | DONE | — | [Freeze source snapshot](epics/E01-training-data-migration/T01-freeze-source-snapshot.md) | KZ-E00-T05 |
| KZ-E01-T02 | DONE | — | [Migrate canonical training data](epics/E01-training-data-migration/T02-migrate-canonical-training-data.md) | KZ-E01-T01 |
| KZ-E01-T03 | DONE | — | [Migrate training history](epics/E01-training-data-migration/T03-migrate-training-history.md) | KZ-E01-T02 |
| KZ-E01-T04 | DONE | — | [Migrate human documentation](epics/E01-training-data-migration/T04-migrate-human-documentation.md) | KZ-E01-T03 |
| KZ-E01-T05 | DONE | — | [Migrate schemas](epics/E01-training-data-migration/T05-migrate-schemas.md) | KZ-E01-T04 |
| KZ-E01-T06 | DONE | — | [Validate training foundation](epics/E01-training-data-migration/T06-validate-training-foundation.md) | KZ-E01-T05 |
| KZ-E02-T01 | DONE | — | [Inventory nutrition and unknowns](epics/E02-nutrition-data-migration/T01-inventory-nutrition-inputs.md) | KZ-E01-T06 |
| KZ-E02-T02 | DONE | — | [Preserve original diet](epics/E02-nutrition-data-migration/T02-preserve-original-diet.md) | KZ-E02-T01, Diet provided |
| KZ-E02-T03 | DONE | — | [Review nutrition plan](epics/E02-nutrition-data-migration/T03-review-nutrition-plan.md) | KZ-E02-T02 |
| KZ-E02-T04 | DONE | — | [Structure nutrition plan](epics/E02-nutrition-data-migration/T04-structure-nutrition-plan.md) | KZ-E02-T03, Decisions approved |
| KZ-E02-T05 | DONE | — | [Create pointer, schema, and guide](epics/E02-nutrition-data-migration/T05-create-nutrition-contracts.md) | KZ-E02-T04 |
| KZ-E02-T06 | DONE | — | [Validate nutrition foundation](epics/E02-nutrition-data-migration/T06-validate-nutrition-foundation.md) | KZ-E02-T05 |
| KZ-E03-T01 | DONE | — | [Define P0 journeys](epics/E03-product-and-architecture/T01-define-p0-journeys.md) | KZ-E01-T06, KZ-E02-T06 |
| KZ-E03-T02 | DONE | — | [Define source-of-truth transition](epics/E03-product-and-architecture/T02-define-source-of-truth-transition.md) | KZ-E03-T01 |
| KZ-E03-T03 | DONE | — | [Define privacy and operations](epics/E03-product-and-architecture/T03-define-privacy-and-operations.md) | KZ-E03-T01 |
| KZ-E03-T04 | DONE | — | [Define architecture](epics/E03-product-and-architecture/T04-define-target-architecture.md) | KZ-E03-T02, KZ-E03-T03 |
| KZ-E03-T05 | DONE | — | [Approve implementation guide](epics/E03-product-and-architecture/T05-approve-implementation-guide.md) | KZ-E03-T04 |
| KZ-E04-T01 | DONE | — | [Create the Next.js application](epics/E04-nextjs-foundation/T01-scaffold-nextjs.md) | KZ-E03-T05, KZ-E00-T07 |
| KZ-E04-T02 | DONE | — | [Configure static quality](epics/E04-nextjs-foundation/T02-configure-static-quality.md) | KZ-E04-T01 |
| KZ-E04-T03 | DONE | — | [Create the server-only boundary](epics/E04-nextjs-foundation/T03-create-server-only-boundary.md) | KZ-E04-T02 |
| KZ-E04-T04 | DONE | — | [Create the accessible shell](epics/E04-nextjs-foundation/T04-create-accessible-shell.md) | KZ-E04-T08 |
| KZ-E04-T05 | DONE | — | [Configure minimal CI](epics/E04-nextjs-foundation/T05-configure-minimal-ci.md) | KZ-E04-T02, KZ-E04-T03, KZ-E04-T06 |
| KZ-E04-T06 | DONE | — | [Record adoption of the shared Design System](epics/E04-nextjs-foundation/T06-adopt-shared-design-system-decision.md) | KZ-E04-T02 |
| KZ-E04-T07 | DONE | — | [Validate technical readiness for the Design System](epics/E04-nextjs-foundation/T07-validate-design-system-readiness.md) | KZ-E04-T05, KZ-E04-T06 |
| KZ-E04-T08 | DONE | — | [Integrate the versioned Design System](epics/E04-nextjs-foundation/T08-integrate-versioned-design-system.md) | KZ-E04-T07 |
| KZ-E04-T09 | DONE | — | [Standardize the React page structure](epics/E04-nextjs-foundation/T09-standardize-react-page-structure.md) | KZ-E04-T04 |
| KZ-E05-T01 | DONE | — | [Model workouts and nutrition](epics/E05-database-and-import/T01-design-relational-model.md) | KZ-E03-T05 |
| KZ-E05-T02 | DONE | — | [Configure database and migrations](epics/E05-database-and-import/T02-configure-database-and-migrations.md) | KZ-E04-T03, KZ-E05-T01 |
| KZ-E05-T03 | DONE | — | [Create idempotent import](epics/E05-database-and-import/T03-create-idempotent-import.md) | KZ-E05-T02 |
| KZ-E05-T04 | DONE | — | [Test persisted integrity](epics/E05-database-and-import/T04-test-persisted-integrity.md) | KZ-E05-T03 |
| KZ-E05-T05 | DONE | — | [Validate backup and restore](epics/E05-database-and-import/T05-validate-backup-and-restore.md) | KZ-E05-T04 |
| KZ-E05-T06 | CANCELLED | — | [Implement personal access](epics/E05-database-and-import/T06-implement-personal-access.md) | KZ-E05-T05 |
| KZ-E05-T07 | DONE | — | [Refine code semantics and boundaries](epics/E05-database-and-import/T07-refine-code-semantics.md) | KZ-E05-T04 |
| KZ-E05-T08 | DONE | — | [Fix dependency vulnerabilities](epics/E05-database-and-import/T08-remediate-dependency-vulnerabilities.md) | KZ-E05-T02 |
| KZ-E05-T10 | DONE | — | [Compare every table in the backup check](epics/E05-database-and-import/T10-check-every-table-of-the-backup.md) | — |
| KZ-E06-T01 | DONE | — | [Project the day's workout and execution](epics/E06-training-execution/T01-project-active-training-plan.md) | KZ-E05-T05 |
| KZ-E06-T02 | DONE | — | [Create the daily workout page](epics/E06-training-execution/T02-create-daily-training-page.md) | KZ-E04-T04, KZ-E06-T01 |
| KZ-E06-T03 | DONE | — | [Record preparation, sets, and comments](epics/E06-training-execution/T03-record-training-execution.md) | KZ-E06-T02 |
| KZ-E06-T04 | READY | P1 | [Show provenance and history](epics/E06-training-execution/T04-show-training-provenance.md) | KZ-E06-T03 |
| KZ-E06-T05 | PLANNED | P1 | [Validate the workout flow](epics/E06-training-execution/T05-validate-training-flow.md) | KZ-E06-T04 |
| KZ-E06-T06 | PLANNED | P2 | [Prescribe target load per exercise and per set](epics/E06-training-execution/T06-prescribe-target-load.md) | KZ-E06-T03 |
| KZ-E06-T07 | CANCELLED | — | [Show the last execution of each set](epics/E06-training-execution/T07-show-previous-set-performance.md) | KZ-E06-T03 |
| KZ-E06-T08 | CANCELLED | — | [Require applicable measures before advancing the set](epics/E06-training-execution/T08-require-applicable-fields-before-next-set.md) | KZ-E06-T03 |
| KZ-E06-T09 | PLANNED | P2 | [Design the rest timer experience](epics/E06-training-execution/T09-design-rest-timer-experience.md) | KZ-E06-T03 |
| KZ-E06-T10 | PLANNED | P2 | [Implement the approved rest timer](epics/E06-training-execution/T10-implement-rest-timer.md) | KZ-E06-T09 |
| KZ-E06-T11 | DONE | — | [Review the daily plan lifecycle](epics/E06-training-execution/T11-review-daily-plan-lifecycle.md) | KZ-E06-T03 |
| KZ-E06-T12 | DONE | — | [Refine editing of the day's activities](epics/E06-training-execution/T12-refine-daily-activity-editing.md) | KZ-E06-T11 |
| KZ-E06-T13 | PLANNED | P2 | [Reconcile future activities when activating another plan](epics/E06-training-execution/T13-reconcile-future-activities-on-plan-change.md) | KZ-E06-T11 |
| KZ-E06-T14 | BLOCKED | P2 | [Move the main navigation to the bottom on mobile](epics/E06-training-execution/T14-add-mobile-bottom-navigation.md) | KZ-E04-T04 |
| KZ-E06-T15 | DONE | — | [Generalize the weekly activity schedule](epics/E06-training-execution/T15-generalize-weekly-training-schedule.md) | KZ-E06-T11 |
| KZ-E06-T16 | DONE | — | [Validate and import the new training program](epics/E06-training-execution/T16-import-new-training-program.md) | KZ-E06-T15 |
| KZ-E06-T17 | DONE | — | [Prepare a controlled restart of the training data](epics/E06-training-execution/T17-prepare-training-data-fresh-start.md) | KZ-E06-T11 |
| KZ-E06-T18 | PLANNED | P2 | [Guide the execution of combined blocks](epics/E06-training-execution/T18-guide-combined-exercise-blocks.md) | KZ-E06-T16 |
| KZ-E06-T19 | DONE | — | [Autofill the planned end of the workout](epics/E06-training-execution/T19-autofill-planned-workout-end.md) | KZ-E06-T12 |
| KZ-E06-T20 | CANCELLED | — | [Remove specific workout from the add options](epics/E06-training-execution/T20-simplify-activity-type-options.md) | KZ-E06-T12 |
| KZ-E06-T21 | CANCELLED | — | [Design the external import of training plans](epics/E06-training-execution/T21-design-external-training-plan-import.md) | KZ-E06-T16 |
| KZ-E06-T22 | DONE | — | [Allow organizing the future schedule without starting workouts](epics/E06-training-execution/T22-allow-future-agenda-editing.md) | KZ-E06-T12 |
| KZ-E06-T23 | DONE | — | [Record footvolley and external activities retrospectively](epics/E06-training-execution/T23-record-external-activities-retrospectively.md) | KZ-E06-T12, KZ-E06-T27 |
| KZ-E06-T24 | DONE | — | [Choose a warm-up and reschedule activities that have not started](epics/E06-training-execution/T24-select-preparation-and-reschedule-activities.md) | KZ-E06-T12, KZ-E06-T19 |
| KZ-E06-T25 | DONE | — | [Add and edit activity modals with a local draft](epics/E06-training-execution/T25-activity-editor-modals-and-drafts.md) | KZ-E06-T24 |
| KZ-E06-T26 | DONE | — | [Independent set execution and history](epics/E06-training-execution/T26-set-execution.md) | KZ-E06-T03, KZ-E09-T09 |
| KZ-E06-T27 | DONE | — | [Mark external activities as done with a checkbox](epics/E06-training-execution/T27-mark-external-activities-done-with-checkbox.md) | — |
| KZ-E06-T28 | DONE | — | [List training plans, open one, and start a workout from it](epics/E06-training-execution/T28-show-active-training-plan-on-plans-page.md) | — |
| KZ-E06-T29 | DONE | — | [Create and edit training plans](epics/E06-training-execution/T29-create-and-edit-training-plans.md) | KZ-E06-T28 |
| KZ-E06-T30 | DONE | — | [Redesign the plans list, plan page, and workout page and choose the active plan in the app](epics/E06-training-execution/T30-redesign-plans-list.md) | KZ-E06-T28 |
| KZ-E06-T31 | DONE | — | [Add the training program editor](epics/E06-training-execution/T31-add-training-plan-editor.md) | KZ-E06-T29, KZ-E06-T50 |
| KZ-E06-T32 | DONE | — | [Add the "⋯" menus to plan and workout cards](epics/E06-training-execution/T32-add-plan-card-menus.md) | KZ-E06-T29 |
| KZ-E06-T33 | PLANNED | P1 | [Follow the per-set prescription in the workout screen](epics/E06-training-execution/T33-follow-per-set-prescription-in-workouts.md) | KZ-E06-T29 |
| KZ-E06-T34 | PLANNED | P1 | [Keep training plans only in the database](epics/E06-training-execution/T34-keep-training-plans-only-in-database.md) | KZ-E06-T29, KZ-E06-T31 |
| KZ-E06-T35 | PLANNED | P2 | [Edit the weekly schedule of a training plan](epics/E06-training-execution/T35-edit-the-weekly-schedule-of-a-plan.md) | KZ-E06-T31, KZ-E17-T08 |
| KZ-E06-T36 | DONE | — | [Fix corrections of completed workouts and activities at midnight](epics/E06-training-execution/T36-fix-training-records.md) | — |
| KZ-E06-T37 | DONE | — | [Add the training page with the workouts of the active plan](epics/E06-training-execution/T37-add-the-training-page.md) | KZ-E06-T30 |
| KZ-E06-T38 | DONE | — | [Keep training screens and editors after a failure](epics/E06-training-execution/T38-keep-training-screens-after-a-failure.md) | — |
| KZ-E06-T39 | DONE | — | [Keep typed training data and close the remaining editing gaps](epics/E06-training-execution/T39-fix-remaining-editing-gaps.md) | — |
| KZ-E06-T40 | PLANNED | P2 | [Add duplicating and deactivating programs to the program list](epics/E06-training-execution/T40-add-program-list-actions.md) | KZ-E06-T32 |
| KZ-E06-T41 | PLANNED | P2 | [Add the start, pause, and finish of a workout to the server](epics/E06-training-execution/T41-record-running-workout-on-server.md) | — |
| KZ-E06-T42 | PLANNED | P2 | [Add editing of the active program](epics/E06-training-execution/T42-change-the-active-program.md) | KZ-E06-T13, KZ-E06-T31, KZ-E06-T41 |
| KZ-E06-T43 | PLANNED | P2 | [Change set removal and the "Anterior" reference in the workout](epics/E06-training-execution/T43-change-set-removal-and-reference.md) | — |
| KZ-E06-T44 | PLANNED | P2 | [Add recording a workout after it was done](epics/E06-training-execution/T44-record-workout-afterwards.md) | — |
| KZ-E06-T45 | PLANNED | P2 | [Add deleting a completed workout](epics/E06-training-execution/T45-delete-completed-workout.md) | — |
| KZ-E06-T46 | PLANNED | P2 | [Change combined exercises to accept more than two](epics/E06-training-execution/T46-change-exercise-group-size.md) | KZ-E06-T31 |
| KZ-E06-T47 | PLANNED | P2 | [Remove the automatic warm-up of sport activities](epics/E06-training-execution/T47-remove-automatic-warm-up.md) | — |
| KZ-E06-T48 | PLANNED | P2 | [Add a time zone to each user](epics/E06-training-execution/T48-add-user-time-zone.md) | KZ-E17-T04 |
| KZ-E06-T49 | DONE | — | [Add the muscle atlas to the workout](epics/E06-training-execution/T49-add-muscle-atlas-to-workout.md) | — |
| KZ-E06-T50 | DONE | — | [Add the full exercise catalog to the program editor](epics/E06-training-execution/T50-use-exercise-catalog-in-program-editor.md) | KZ-E06-T29 |
| KZ-E06-T51 | PLANNED | P3 | [Add the exercises missing from the catalog](epics/E06-training-execution/T51-add-missing-exercises-to-catalog.md) | KZ-E06-T50 |
| KZ-E06-T52 | DONE | — | [Correct the muscle data of the exercise catalog](epics/E06-training-execution/T52-correct-catalog-muscles.md) | — |
| KZ-E06-T53 | PLANNED | P3 | [Add original images to the exercise picker filters](epics/E06-training-execution/T53-add-images-to-exercise-picker-filters.md) | KZ-E06-T31 |
| KZ-E06-T54 | DONE | — | [Change the workout to one screen that stays open when it starts and finishes](epics/E06-training-execution/T54-keep-one-workout-screen-mounted.md) | KZ-E06-T31 |
| KZ-E06-T55 | DONE | — | [Illustrate equipment options in the exercise picker](epics/E06-training-execution/T55-illustrate-equipment-filter-options.md) | — |
| KZ-E06-T56 | DONE | — | [Show highlighted muscle thumbnails in the exercise picker](epics/E06-training-execution/T56-highlight-muscles-in-filter-options.md) | KZ-E06-T49 |
| KZ-E06-T57 | PLANNED | P2 | [Add exercise details to the picker](epics/E06-training-execution/T57-add-exercise-details-to-picker.md) | KZ-E06-T31 |
| KZ-E06-T58 | PLANNED | P2 | [Check the open acceptance items of the program editor](epics/E06-training-execution/T58-check-program-editor-acceptance.md) | KZ-E06-T31 |
| KZ-E06-T59 | PLANNED | P2 | [Replace the small library exercises that the catalog has](epics/E06-training-execution/T59-replace-small-library-exercises.md) | KZ-E06-T50 |
| KZ-E06-T60 | PLANNED | P2 | [Review the exercise instructions and show them in the catalog exercises](epics/E06-training-execution/T60-review-exercise-instructions.md) | KZ-E06-T59 |
| KZ-E06-T61 | PLANNED | P2 | [Define the rules for distance and assistance in a set](epics/E06-training-execution/T61-define-distance-and-assistance-rules.md) | KZ-E06-T50 |
| KZ-E06-T62 | PLANNED | P2 | [Show in each set only the fields its exercise uses](epics/E06-training-execution/T62-show-only-the-fields-a-set-uses.md) | KZ-E06-T61 |
| KZ-E06-T63 | PLANNED | P2 | [Show the muscle map of a program](epics/E06-training-execution/T63-show-program-muscle-map.md) | KZ-E06-T54, KZ-E06-T65 |
| KZ-E06-T64 | PLANNED | P2 | [List the unsaved sets when a workout edit is saved](epics/E06-training-execution/T64-list-unsaved-sets-on-save.md) | KZ-E06-T54 |
| KZ-E06-T65 | DONE | — | [Use one card for programs and workouts](epics/E06-training-execution/T65-use-one-card-for-programs-and-workouts.md) | KZ-E06-T54 |
| KZ-E06-T66 | DONE | — | [Order programs by dragging, with the main one at the top](epics/E06-training-execution/T66-order-programs-by-dragging.md) | KZ-E06-T65, KZ-E10-T15 |
| KZ-E06-T67 | DONE | — | [Add a pause button to the workout screen](epics/E06-training-execution/T67-add-pause-button-to-workout.md) | KZ-E06-T54 |
| KZ-E06-T68 | DONE | — | [Keep the time of a set when a completed workout is corrected](epics/E06-training-execution/T68-keep-set-time-on-correction.md) | — |
| KZ-E07-T01 | DONE | — | [Project the diet and the day's execution](epics/E07-nutrition-execution/T01-project-active-nutrition-plan.md) | KZ-E05-T05, KZ-E17-T09 |
| KZ-E07-T02 | DONE | — | [Create the diet page for the day](epics/E07-nutrition-execution/T02-create-nutrition-page.md) | KZ-E04-T04, KZ-E07-T01 |
| KZ-E07-T03 | DONE | — | [Record choices, adherence, and comments](epics/E07-nutrition-execution/T03-record-meal-execution.md) | KZ-E07-T02 |
| KZ-E07-T04 | PLANNED | P2 | [Show safety and provenance](epics/E07-nutrition-execution/T04-show-nutrition-safety.md) | KZ-E07-T03 |
| KZ-E07-T05 | PLANNED | P2 | [Validate the nutrition flow](epics/E07-nutrition-execution/T05-validate-nutrition-flow.md) | KZ-E07-T04 |
| KZ-E07-T06 | DONE | — | [Create and edit nutrition plans](epics/E07-nutrition-execution/T06-create-and-edit-nutrition-plans.md) | KZ-E17-T09 |
| KZ-E07-T07 | PLANNED | P2 | [Add the food composition table](epics/E07-nutrition-execution/T07-add-the-food-composition-table.md) | KZ-E05-T05 |
| KZ-E07-T08 | PLANNED | P2 | [Choose foods from the table in the nutrition plan](epics/E07-nutrition-execution/T08-choose-foods-from-the-table-in-the-plan.md) | KZ-E07-T06, KZ-E07-T07 |
| KZ-E07-T09 | READY | P1 | [Use the training program screen for nutrition programs](epics/E07-nutrition-execution/T09-use-the-training-program-screen-for-nutrition.md) | KZ-E07-T06 |
| KZ-E08-T01 | PLANNED | P2 | [Publish preview](epics/E08-personal-release/T01-deploy-preview.md) | KZ-E06-T05, KZ-E07-T05, KZ-E15-T08, KZ-E17-T02, KZ-E17-T05 |
| KZ-E08-T02 | PLANNED | P2 | [Validate access control](epics/E08-personal-release/T02-protect-access.md) | KZ-E08-T01 |
| KZ-E08-T03 | PLANNED | P2 | [Prepare production](epics/E08-personal-release/T03-prepare-production.md) | KZ-E08-T02, KZ-E08-T06, KZ-E05-T05 |
| KZ-E08-T04 | PLANNED | P2 | [Validate operations and rollback](epics/E08-personal-release/T04-validate-operations-and-rollback.md) | KZ-E08-T03 |
| KZ-E08-T05 | PLANNED | P2 | [Release the personal MVP](epics/E08-personal-release/T05-release-personal-mvp.md) | KZ-E08-T04 |
| KZ-E08-T06 | PLANNED | P2 | [Prepare the API production](epics/E08-personal-release/T06-prepare-api-production.md) | KZ-E08-T02, KZ-E15-T08, Owner confirms the production database location, Owner provides production Google and email credentials |
| KZ-E09-T01 | PLANNED | P3 | [Design sleep and general activities](epics/E09-future-evolution/T01-design-sleep-and-general-activities.md) | KZ-E08-T05 |
| KZ-E09-T02 | PLANNED | P3 | [Implement sleep tracking](epics/E09-future-evolution/T02-implement-sleep-tracking.md) | KZ-E09-T01, KZ-E14-T08 |
| KZ-E09-T03 | PLANNED | P3 | [Implement general activity logging](epics/E09-future-evolution/T03-implement-general-activity-tracking.md) | KZ-E09-T01, KZ-E14-T08 |
| KZ-E09-T04 | PLANNED | P3 | [Validate sleep and activity journeys](epics/E09-future-evolution/T04-validate-sleep-and-activity-flows.md) | KZ-E09-T02, KZ-E09-T03 |
| KZ-E09-T05 | CANCELLED | — | [Design i18n architecture and English-first policy](epics/E09-future-evolution/T05-design-i18n-and-english-policy.md) | KZ-E06-T05, KZ-E07-T05, KZ-E09-T04 |
| KZ-E09-T06 | CANCELLED | — | [Internationalize product and canonical content](epics/E09-future-evolution/T06-internationalize-product-content.md) | KZ-E09-T05 |
| KZ-E09-T07 | CANCELLED | — | [Migrate documentation and delivery to English](epics/E09-future-evolution/T07-migrate-documentation-to-english.md) | KZ-E09-T05 |
| KZ-E09-T08 | CANCELLED | — | [Validate multilingual experience](epics/E09-future-evolution/T08-validate-multilingual-experience.md) | KZ-E09-T06, KZ-E09-T07 |
| KZ-E09-T09 | DONE | — | [Internationalize the current interface in Portuguese and English](epics/E09-future-evolution/T09-localize-current-interface.md) | — |
| KZ-E09-T10 | PLANNED | P3 | [Explore gamification and friend challenges](epics/E09-future-evolution/T10-explore-gamification-and-friend-challenges.md) | KZ-E08-T05 |
| KZ-E09-T11 | PLANNED | P1 | [Show the product in English, Portuguese, and Spanish](epics/E09-future-evolution/T11-add-spanish-product-copy.md) | — |
| KZ-E09-T12 | CANCELLED | — | [Import a training or nutrition plan from a file](epics/E09-future-evolution/T12-import-plans-from-file.md) | KZ-E06-T29, KZ-E17-T07 |
| KZ-E10-T01 | DONE | — | [Integrate the portfolio visual language into Kaizen](epics/E10-portfolio-visual-alignment/T01-implement-portfolio-visual-alignment.md) | KZ-E06-T25 |
| KZ-E10-T02 | DONE | — | [Player and activity record in a modal](epics/E10-portfolio-visual-alignment/T02-activity-player-and-completion-modal.md) | KZ-E10-T01 |
| KZ-E10-T03 | DONE | — | [Fix navigation and standardize dialog actions](epics/E10-portfolio-visual-alignment/T03-dialog-actions.md) | KZ-E10-T02 |
| KZ-E10-T04 | DONE | — | [Standardize the visual structure of dialogs](epics/E10-portfolio-visual-alignment/T04-dialog-structure.md) | KZ-E10-T03 |
| KZ-E10-T05 | DONE | — | [Unify dialog behavior](epics/E10-portfolio-visual-alignment/T05-unify-dialog-behavior.md) | KZ-E10-T04 |
| KZ-E10-T06 | DONE | — | [Per-session form drafts](epics/E10-portfolio-visual-alignment/T06-session-form-drafts.md) | KZ-E10-T05 |
| KZ-E10-T07 | DONE | — | [Fix the findings of the draft review](epics/E10-portfolio-visual-alignment/T07-fix-draft-review.md) | KZ-E10-T06 |
| KZ-E10-T08 | DONE | — | [Adjust Today and the app entry](epics/E10-portfolio-visual-alignment/T08-today-navigation.md) | KZ-E10-T07 |
| KZ-E10-T09 | IN_PROGRESS | P1 | [Complete the adoption of the Mira design system](epics/E10-portfolio-visual-alignment/T09-complete-mira-adoption.md) | KZ-E10-T08 |
| KZ-E10-T10 | DONE | — | [Install `@fradelli/ui` 0.9.0 from public npm](epics/E10-portfolio-visual-alignment/T10-install-published-ui-release.md) | DS-E04-T03 |
| KZ-E10-T11 | DONE | — | [Install `@fradelli/ui` 0.10.0](epics/E10-portfolio-visual-alignment/T11-install-ui-0-10-0.md) | DS-E02-T19 |
| KZ-E10-T12 | DONE | — | [Replace the Kaizen logo with the approved kit](epics/E10-portfolio-visual-alignment/T12-adopt-approved-brand-kit.md) | — |
| KZ-E10-T13 | PLANNED | P2 | [Plan the Kaizen desktop sidebar](epics/E10-portfolio-visual-alignment/T13-plan-desktop-sidebar.md) | — |
| KZ-E10-T14 | DONE | — | [Apply the Kaizen Aurora Padrão brand kit](epics/E10-portfolio-visual-alignment/T14-apply-aurora-padrao-brand-kit.md) | — |
| KZ-E10-T15 | DONE | — | [Change every drag in Kaizen to the design system standard](epics/E10-portfolio-visual-alignment/T15-adopt-ui-0-14-0-and-shared-drag.md) | KZ-E06-T31, DS-E02-T25 |
| KZ-E10-T16 | PLANNED | P1 | [Change every dialog in Kaizen to one pattern](epics/E10-portfolio-visual-alignment/T16-change-dialogs-to-one-pattern.md) | KZ-E06-T54, KZ-E10-T15 |
| KZ-E10-T17 | PLANNED | P2 | [Change every button in Kaizen to one color and icon standard](epics/E10-portfolio-visual-alignment/T17-change-buttons-to-one-standard.md) | KZ-E06-T31, KZ-E06-T67, KZ-E10-T15, DS-E02-T26 |
| KZ-E11-T01 | DONE | — | [Validate the integrated schedule base](epics/E11-schedule-evolution/T01-validate-integrated-schedule.md) | — |
| KZ-E11-T02 | DONE | — | [Validate the selection and drag-and-drop POC](epics/E11-schedule-evolution/T02-prototype-calendar-interactions.md) | KZ-E11-T01 |
| KZ-E11-T03 | DONE | — | [Integrate the approved gestures with persistence](epics/E11-schedule-evolution/T03-persist-calendar-interactions.md) | KZ-E11-T02 |
| KZ-E11-T04 | DONE | — | [Move and resize an individual reservation](epics/E11-schedule-evolution/T04-edit-individual-reservations.md) | KZ-E11-T03 |
| KZ-E11-T05 | DONE | — | [Link and unlink common activities](epics/E11-schedule-evolution/T05-link-common-activities.md) | KZ-E11-T03 |
| KZ-E11-T06 | PLANNED | P3 | [Define the schedule interaction extensions](epics/E11-schedule-evolution/T06-define-calendar-extension-rules.md) | — |
| KZ-E11-T07 | PLANNED | P3 | [Detail recurrence and time records](epics/E11-schedule-evolution/T07-plan-recurrence-and-time-records.md) | — |
| KZ-E11-T08 | PLANNED | P3 | [Define overlap presentation and the grouper](epics/E11-schedule-evolution/T08-define-overlap-presentation.md) | — |
| KZ-E11-T09 | PLANNED | P1 | [Rebuild the activity editor with automatic saving](epics/E11-schedule-evolution/T09-rebuild-activity-editor.md) | KZ-E11-T03, KZ-E12-T36, DS-E02-T24 |
| KZ-E11-T10 | PLANNED | P2 | [Repeat common activities](epics/E11-schedule-evolution/T10-repeat-activities.md) | KZ-E11-T09 |
| KZ-E11-T11 | PLANNED | P3 | [Copy, cut, and duplicate activities](epics/E11-schedule-evolution/T11-copy-and-duplicate-activities.md) | KZ-E11-T10 |
| KZ-E11-T12 | DONE | — | [Keep the items of an edited or deleted schedule block](epics/E11-schedule-evolution/T12-keep-items-of-edited-blocks.md) | — |
| KZ-E12-T01 | DONE | — | [Sanitize dependencies and overrides](epics/E12-code-health/T01-sanitize-dependencies-and-overrides.md) | KZ-E00-T13 |
| KZ-E12-T02 | DONE | — | [Apply security headers and error and loading pages](epics/E12-code-health/T02-add-security-headers-and-route-states.md) | — |
| KZ-E12-T03 | PLANNED | P2 | [Align the schedule with the architecture boundaries](epics/E12-code-health/T03-align-schedule-with-architecture-boundaries.md) | — |
| KZ-E12-T04 | PLANNED | P2 | [Unify the Zod schemas between client and server](epics/E12-code-health/T04-unify-zod-schemas.md) | KZ-E12-T03 |
| KZ-E12-T05 | PLANNED | P2 | [Replace text error messages with typed codes](epics/E12-code-health/T05-replace-text-errors-with-typed-codes.md) | KZ-E12-T04 |
| KZ-E12-T06 | PLANNED | P2 | [Remove the duplicate refresh after mutations](epics/E12-code-health/T06-remove-duplicate-refresh-after-mutations.md) | — |
| KZ-E12-T07 | PLANNED | P2 | [Split the workout repository and move the rules to the domain](epics/E12-code-health/T07-split-training-repository.md) | KZ-E12-T05 |
| KZ-E12-T08 | PLANNED | P2 | [Decide the global state pattern](epics/E12-code-health/T08-decide-state-and-form-patterns.md) | — |
| KZ-E12-T09 | PLANNED | P2 | [Migrate the schedule caches and the workout draft to the approved store](epics/E12-code-health/T09-migrate-client-caches-to-approved-store.md) | KZ-E12-T08 |
| KZ-E12-T10 | PLANNED | P2 | [Migrate the activity form to the approved pattern](epics/E12-code-health/T10-migrate-activity-form-to-approved-pattern.md) | KZ-E12-T36, KZ-E10-T16 is in developer |
| KZ-E12-T11 | PLANNED | P2 | [Tighten the strict TypeScript options](epics/E12-code-health/T11-tighten-typescript-strictness.md) | KZ-E12-T07 |
| KZ-E12-T12 | READY | P2 | [Create E2E tests for the critical journeys](epics/E12-code-health/T12-create-critical-e2e-tests.md) | KZ-E12-T02 |
| KZ-E12-T13 | PLANNED | P2 | [Standardize imports and the folder structure of the features](epics/E12-code-health/T13-standardize-imports-and-feature-folders.md) | KZ-E12-T09 |
| KZ-E12-T14 | PLANNED | P2 | [Report integration test coverage and raise the coverage floor](epics/E12-code-health/T14-report-integration-coverage.md) | — |
| KZ-E12-T15 | PLANNED | P2 | [Split the schedule writer into one handler per command](epics/E12-code-health/T15-split-schedule-writer.md) | KZ-E12-T03 |
| KZ-E12-T16 | PLANNED | P2 | [Move the training schedule materialization rules to the domain](epics/E12-code-health/T16-move-schedule-materialization-to-domain.md) | — |
| KZ-E12-T17 | PLANNED | P2 | [Enable type-aware and accessibility lint rules](epics/E12-code-health/T17-enable-typed-and-accessibility-lint.md) | — |
| KZ-E12-T18 | PLANNED | P2 | [Add indexes for foreign keys without one](epics/E12-code-health/T18-add-foreign-key-indexes.md) | — |
| KZ-E12-T19 | PLANNED | P2 | [Decide whether the foundations showcase route ships to production](epics/E12-code-health/T19-decide-foundations-route-exposure.md) | — |
| KZ-E12-T20 | PLANNED | P2 | [Split the oversized training UI components](epics/E12-code-health/T20-split-oversized-training-components.md) | KZ-E12-T13 |
| KZ-E12-T21 | PLANNED | P2 | [Triage the open dependency updates and plan the major upgrades](epics/E12-code-health/T21-triage-dependency-updates.md) | KZ-E12-T01 |
| KZ-E12-T22 | DONE | — | [Close the gaps in the layer boundary validator](epics/E12-code-health/T22-close-layer-validator-gaps.md) | KZ-E00-T27, PB-E05-T03, PB-E05-T05, PB-E05-T06, PB-E05-T07, PB-E05-T08 |
| KZ-E12-T23 | CANCELLED | — | [Remediate the semver 6.3.1 audit advisory](epics/E12-code-health/T23-remediate-semver-advisory.md) | — |
| KZ-E12-T24 | DONE | — | [Remediate the vite 8.2.4 audit advisory](epics/E12-code-health/T24-remediate-vite-advisory.md) | — |
| KZ-E12-T25 | PLANNED | P2 | [Load the exercise library as a shared seed](epics/E12-code-health/T25-seed-the-exercise-library-without-import.md) | KZ-E06-T34 |
| KZ-E12-T26 | PLANNED | P2 | [Remove the repository plan import and its tables](epics/E12-code-health/T26-remove-the-repository-plan-import.md) | KZ-E06-T34, KZ-E07-T06, KZ-E12-T25, KZ-E17-T09 |
| KZ-E12-T27 | DONE | — | [Remediate the mysql2 3.24.4 audit advisory](epics/E12-code-health/T27-remediate-mysql2-advisory.md) | — |
| KZ-E12-T28 | PLANNED | P2 | [Make each loading screen look like its page](epics/E12-code-health/T28-match-loading-screens-to-pages.md) | DS-E02-T21 |
| KZ-E12-T29 | DONE | — | [Share the confirmation dialog, action messages, and route error](epics/E12-code-health/T29-share-dialogs-messages-and-route-errors.md) | — |
| KZ-E12-T30 | DONE | — | [Share the plan list between training and nutrition](epics/E12-code-health/T30-share-the-plan-list.md) | KZ-E12-T29 |
| KZ-E12-T31 | DONE | — | [Rename plans to programs in the interface](epics/E12-code-health/T31-rename-plans-to-programs.md) | KZ-E12-T30 |
| KZ-E12-T32 | PLANNED | P2 | [Remove the unused workout rules and fields](epics/E12-code-health/T32-remove-unused-workout-rules.md) | KZ-E06-T34, KZ-E06-T41, KZ-E06-T47 |
| KZ-E12-T33 | PLANNED | P3 | [Change workout names, doses, and exercise guidance to checked columns](epics/E12-code-health/T33-store-workout-data-in-checked-columns.md) | KZ-E12-T25, KZ-E12-T26 |
| KZ-E12-T34 | PLANNED | P3 | [Remove the old workout record tables](epics/E12-code-health/T34-remove-old-workout-record-tables.md) | KZ-E12-T26 |
| KZ-E12-T35 | PLANNED | P3 | [Change the warm-up and workout texts in the interface](epics/E12-code-health/T35-change-warm-up-and-workout-texts.md) | KZ-E12-T31 |
| KZ-E12-T36 | DONE | — | [Add React Hook Form and shared field errors to Kaizen](epics/E12-code-health/T36-add-form-foundation.md) | — |
| KZ-E12-T37 | PLANNED | P1 | [Change the program and workout editing to show each field error before saving](epics/E12-code-health/T37-show-field-errors-in-program-and-workout.md) | KZ-E12-T36, KZ-E06-T31, KZ-E10-T15 |
| KZ-E12-T38 | PLANNED | P2 | [Change the running workout and its completion to show what is missing in each field](epics/E12-code-health/T38-show-field-errors-in-running-workout.md) | KZ-E12-T37, KZ-E06-T54 is in developer, KZ-E10-T16 is in developer |
| KZ-E12-T39 | PLANNED | P2 | [Migrate the nutrition forms to React Hook Form](epics/E12-code-health/T39-migrate-nutrition-forms.md) | KZ-E12-T36, KZ-E10-T16 is in developer |
| KZ-E12-T40 | PLANNED | P2 | [Migrate the task and name forms of the schedule to React Hook Form](epics/E12-code-health/T40-migrate-schedule-forms.md) | KZ-E12-T36, KZ-E10-T15 |
| KZ-E12-T41 | DONE | — | [Remediate the minimatch and js-yaml audit advisories](epics/E12-code-health/T41-remediate-lint-advisories.md) | — |
| KZ-E12-T42 | DONE | — | [Add the interface evidence to the governance check of pull requests](epics/E12-code-health/T42-add-interface-evidence-check.md) | PB-E05-T28 |
| KZ-E12-T43 | DONE | — | [Remove the unused history tables of the schedule](epics/E12-code-health/T43-remove-schedule-history-tables.md) | — |
| KZ-E13-T01 | DONE | — | [Remove the background from the Kaizen browser icon](epics/E13-installable-web-app/T01-remove-icon-background.md) | Owner sends the Kaizen icon files with a transparent background |
| KZ-E13-T02 | DONE | — | [Show an install hint on mobile](epics/E13-installable-web-app/T02-show-install-hint-on-mobile.md) | KZ-E13-T01 |
| KZ-E14-T01 | DONE | — | [Map every Kaizen area for offline use](epics/E14-progressive-web-app/T01-map-offline-areas.md) | — |
| KZ-E14-T02 | DONE | — | [Plan the Kaizen offline work from the map](epics/E14-progressive-web-app/T02-plan-offline-work.md) | KZ-E14-T01 |
| KZ-E14-T03 | PLANNED | P3 | [Add the service worker and the offline app shell](epics/E14-progressive-web-app/T03-add-service-worker.md) | KZ-E14-T01, KZ-E13-T02 |
| KZ-E14-T04 | PLANNED | P3 | [Subscribe to push notifications](epics/E14-progressive-web-app/T04-subscribe-to-push.md) | KZ-E14-T03 |
| KZ-E14-T05 | PLANNED | P3 | [Send workout reminders](epics/E14-progressive-web-app/T05-send-workout-reminders.md) | KZ-E14-T04 |
| KZ-E14-T06 | PLANNED | P3 | [Show the schedule offline with the last data seen](epics/E14-progressive-web-app/T06-show-schedule-offline.md) | KZ-E14-T03 |
| KZ-E14-T07 | PLANNED | P3 | [Open the workouts of today and tomorrow offline](epics/E14-progressive-web-app/T07-open-workouts-offline.md) | KZ-E14-T03, KZ-E14-T06 |
| KZ-E14-T08 | PLANNED | P3 | [Queue offline writes and sync them](epics/E14-progressive-web-app/T08-queue-offline-writes.md) | KZ-E14-T03, KZ-E14-T06, KZ-E17-T05 |
| KZ-E14-T09 | PLANNED | P3 | [Finish workouts offline](epics/E14-progressive-web-app/T09-finish-workouts-offline.md) | KZ-E14-T03, KZ-E14-T07, KZ-E14-T08 |
| KZ-E14-T10 | PLANNED | P3 | [Create and check tasks offline](epics/E14-progressive-web-app/T10-create-and-check-tasks-offline.md) | KZ-E14-T03, KZ-E14-T06, KZ-E14-T08 |
| KZ-E14-T11 | PLANNED | P3 | [Disable online-only writes without a connection](epics/E14-progressive-web-app/T11-disable-online-only-writes.md) | KZ-E14-T03, KZ-E14-T06, KZ-E14-T07 |
| KZ-E15-T01 | DONE | — | [Define the C# API architecture](epics/E15-accounts-and-csharp-api/T01-define-csharp-api-architecture.md) | — |
| KZ-E15-T02 | DONE | — | [Create the C# API repository](epics/E15-accounts-and-csharp-api/T02-create-csharp-api-repository.md) | KZ-E15-T01, Owner creates the API repository |
| KZ-E15-T03 | DONE | — | [Implement accounts and sessions](epics/E15-accounts-and-csharp-api/T03-implement-accounts-and-sessions.md) | KZ-E15-T02 |
| KZ-E15-T04 | IN_PROGRESS | P1 | [Implement magic link and Google sign-in](epics/E15-accounts-and-csharp-api/T04-implement-sign-in-methods.md) | KZ-E15-T03, Owner creates the local Google OAuth client |
| KZ-E15-T05 | CANCELLED | — | [Link workspaces to accounts](epics/E15-accounts-and-csharp-api/T05-link-workspaces-to-accounts.md) | KZ-E15-T01 |
| KZ-E15-T06 | CANCELLED | — | [Add sign-in to the web app](epics/E15-accounts-and-csharp-api/T06-add-sign-in-to-web-app.md) | KZ-E15-T04 |
| KZ-E15-T07 | CANCELLED | — | [Require a session for workspace data](epics/E15-accounts-and-csharp-api/T07-require-session-for-workspace-data.md) | KZ-E15-T05, KZ-E15-T06 |
| KZ-E15-T08 | PLANNED | P2 | [Publish the API preview](epics/E15-accounts-and-csharp-api/T08-publish-api-preview.md) | KZ-E15-T11, KZ-E17-T02, Owner confirms the preview database location, Owner provides preview Google and email credentials |
| KZ-E15-T09 | CANCELLED | — | [Add accounts and sessions to the offline map](epics/E15-accounts-and-csharp-api/T09-add-accounts-to-offline-map.md) | KZ-E15-T01 |
| KZ-E15-T10 | PLANNED | P1 | [Add password enrollment and sign-in](epics/E15-accounts-and-csharp-api/T10-add-password-enrollment-and-sign-in.md) | KZ-E15-T04 |
| KZ-E15-T11 | PLANNED | P1 | [Add password change and recovery](epics/E15-accounts-and-csharp-api/T11-add-password-change-and-recovery.md) | KZ-E15-T10 |
| KZ-E15-T12 | PLANNED | P2 | [Add account data operations to Auth](epics/E15-accounts-and-csharp-api/T12-add-auth-account-data-operations.md) | KZ-E15-T11 |
| KZ-E15-T13 | PLANNED | P2 | [Complete the privacy gates for public signup](epics/E15-accounts-and-csharp-api/T13-complete-public-signup-privacy-gates.md) | KZ-E15-T12, KZ-E17-T05, Owner approves the public privacy policy and account data process |
| KZ-E15-T14 | PLANNED | P2 | [Enable verified public signup](epics/E15-accounts-and-csharp-api/T14-enable-verified-public-signup.md) | KZ-E08-T05, KZ-E15-T13, KZ-E17-T06, Owner authorizes activation of public signup |
| KZ-E16-T01 | PLANNED | P3 | [Plan the backend migration by area](epics/E16-backend-migration/T01-plan-migration-by-area.md) | KZ-E15-T01 |
| KZ-E17-T01 | IN_PROGRESS | P1 | [Define the hosting and domain requirements](epics/E17-google-sign-in-and-hosting/T01-decide-sign-in-and-hosting.md) | — |
| KZ-E17-T02 | PLANNED | P1 | [Connect the Kaizen domain to the VPS](epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md) | KZ-E17-T01 |
| KZ-E17-T03 | PLANNED | P1 | [Connect the web app to Kaizen API authentication](epics/E17-google-sign-in-and-hosting/T03-add-google-sign-in.md) | KZ-E15-T11 |
| KZ-E17-T04 | PLANNED | P1 | [Link workspaces to accounts](epics/E17-google-sign-in-and-hosting/T04-link-workspaces-to-accounts.md) | KZ-E17-T03, KZ-E17-T07 |
| KZ-E17-T05 | PLANNED | P1 | [Require a session for workspace data](epics/E17-google-sign-in-and-hosting/T05-require-session-for-workspace-data.md) | KZ-E17-T03, KZ-E17-T04 |
| KZ-E17-T06 | PLANNED | P1 | [Add accounts and sessions to the offline map](epics/E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) | KZ-E15-T01 |
| KZ-E17-T07 | DONE | — | [Map which data belongs to each account](epics/E17-google-sign-in-and-hosting/T07-map-account-data.md) | — |
| KZ-E17-T08 | DONE | — | [Give training plans and the active plan a workspace](epics/E17-google-sign-in-and-hosting/T08-give-training-plans-a-workspace.md) | KZ-E17-T07 |
| KZ-E17-T09 | DONE | — | [Give nutrition plans and the active plan a workspace](epics/E17-google-sign-in-and-hosting/T09-give-nutrition-plans-a-workspace.md) | KZ-E17-T07 |

When a task finishes, the Kaizen repository also records it in its `CHANGELOG.md`.
