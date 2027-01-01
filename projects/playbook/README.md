# Playbook roadmap

Canonical status of every `PB-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md).

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| PB-E00 | DONE | [Repository foundation](epics/E00-repository-foundation/README.md) | The former Suna docs repository works as the shared playbook |
| PB-E01 | DONE | [Project migration](epics/E01-project-migration/README.md) | Design system, Kaizen, and Suna roadmaps live here |
| PB-E02 | IN_PROGRESS | [Shared standards](epics/E02-shared-standards/README.md) | Architecture and organization rules shared across projects |
| PB-E03 | DONE | [Roadmap viewer](epics/E03-roadmap-viewer/README.md) | The interactive viewer reads every project from this repository, carries the Fradelli logo, and maps each project by area and phase |
| PB-E04 | DONE | [Task priority](epics/E04-task-priority/README.md) | Every open task has a priority, validated by the check and shown in the viewer |
| PB-E05 | IN_PROGRESS | [Delivery pipeline](epics/E05-delivery-pipeline/README.md) | Claude and Codex plan, refine, and deliver any task through the same ordered skills |
| PB-E06 | IN_PROGRESS | [Playbook board](epics/E06-playbook-board/README.md) | Users and agents plan and follow every project in one web app with a database |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| PB-E00-T01 | DONE | — | [Create the playbook structure](epics/E00-repository-foundation/T01-create-playbook-structure.md) | — |
| PB-E00-T02 | DONE | — | [Retire Jira and legacy Sandicts routing](epics/E00-repository-foundation/T02-retire-jira-and-legacy-routing.md) | PB-E00-T01 |
| PB-E00-T03 | DONE | — | [Publish the Suna business rules in the playbook](epics/E00-repository-foundation/T03-relocate-suna-product-docs.md) | PB-E00-T01 |
| PB-E00-T04 | DONE | — | [Create the roadmap check](epics/E00-repository-foundation/T04-create-roadmap-check.md) | PB-E00-T01 |
| PB-E00-T05 | DONE | — | [Allow parallel tasks per project](epics/E00-repository-foundation/T05-allow-parallel-tasks.md) | PB-E00-T04 |
| PB-E00-T06 | DONE | — | [Remove the in-progress limit](epics/E00-repository-foundation/T06-remove-in-progress-limit.md) | PB-E00-T05 |
| PB-E00-T07 | DONE | — | [Batch status changes into a daily commit](epics/E00-repository-foundation/T07-batch-daily-status-commits.md) | PB-E00-T06 |
| PB-E00-T08 | DONE | — | [Add the update-roadmap skill](epics/E00-repository-foundation/T08-add-update-roadmap-skill.md) | PB-E00-T04 |
| PB-E00-T09 | DONE | — | [Fix the module, link, and CI gaps of the playbook](epics/E00-repository-foundation/T09-fix-repository-organization.md) | — |
| PB-E01-T01 | DONE | — | [Import the design system roadmap](epics/E01-project-migration/T01-import-design-system-roadmap.md) | PB-E00-T01 |
| PB-E01-T02 | DONE | — | [Migrate the Kaizen roadmap](epics/E01-project-migration/T02-migrate-kaizen-roadmap.md) | PB-E00-T01 |
| PB-E01-T03 | DONE | — | [Create the Suna roadmap](epics/E01-project-migration/T03-create-suna-roadmap.md) | PB-E00-T03 |
| PB-E01-T04 | DONE | — | [Define how project repositories use the playbook](epics/E01-project-migration/T04-define-repository-integration.md) | PB-E02-T04 |
| PB-E02-T01 | DONE | — | [Inventory the Kaizen rules](epics/E02-shared-standards/T01-inventory-kaizen-rules.md) | PB-E00-T01 |
| PB-E02-T02 | IN_PROGRESS | P1 | [Define the stack profiles](epics/E02-shared-standards/T02-define-stack-profiles.md) | PB-E02-T01 |
| PB-E02-T03 | PLANNED | P2 | [Migrate the general standards](epics/E02-shared-standards/T03-migrate-general-standards.md) | PB-E02-T02 |
| PB-E02-T04 | DONE | — | [Create the writing standard](epics/E02-shared-standards/T04-create-writing-standard.md) | PB-E00-T04 |
| PB-E02-T05 | DONE | — | [Apply the writing standard to open tasks](epics/E02-shared-standards/T05-apply-writing-standard-to-open-tasks.md) | PB-E02-T04 |
| PB-E02-T06 | PLANNED | P0 | [Create the progressive web app standard](epics/E02-shared-standards/T06-create-pwa-standard.md) | KZ-E14-T01 |
| PB-E02-T07 | DONE | — | [Create the branch and release standard](epics/E02-shared-standards/T07-create-branch-and-release-standard.md) | PB-E02-T04 |
| PB-E02-T08 | DONE | — | [Define the branch prefix per agent](epics/E02-shared-standards/T08-define-agent-branch-prefix.md) | PB-E02-T07 |
| PB-E02-T09 | DONE | — | [Create the pull request review standard](epics/E02-shared-standards/T09-create-pull-request-review-standard.md) | — |
| PB-E02-T10 | PLANNED | P3 | [Sort the Portuguese documents of the playbook](epics/E02-shared-standards/T10-sort-portuguese-documents.md) | — |
| PB-E02-T11 | DONE | — | [Create the react-hook-form standard](epics/E02-shared-standards/T11-create-react-hook-form-standard.md) | — |
| PB-E02-T12 | DONE | — | [Define the local workspace layout](epics/E02-shared-standards/T12-define-local-workspace-layout.md) | — |
| PB-E02-T13 | DONE | — | [Keep product business rules in the playbook](epics/E02-shared-standards/T13-keep-business-rules-in-playbook.md) | — |
| PB-E02-T14 | DONE | — | [Define the business rule format and check it](epics/E02-shared-standards/T14-define-business-rule-format.md) | — |
| PB-E02-T15 | DONE | — | [Keep local files in the project folders](epics/E02-shared-standards/T15-keep-local-files-in-project-folders.md) | — |
| PB-E02-T16 | DONE | — | [Create the component reuse standard and skill](epics/E02-shared-standards/T16-create-component-reuse-standard.md) | — |
| PB-E02-T17 | DONE | — | [Add the Kaizen API to the integration standard](epics/E02-shared-standards/T17-add-kaizen-api-to-integration-standard.md) | — |
| PB-E02-T18 | DONE | — | [Create the glossary and the story and task rules](epics/E02-shared-standards/T18-create-glossary-and-story-task-rules.md) | — |
| PB-E03-T01 | DONE | — | [Move the roadmap viewer](epics/E03-roadmap-viewer/T01-move-roadmap-viewer.md) | PB-E01-T01, PB-E01-T02 |
| PB-E03-T02 | DONE | — | [Apply the Fradelli logo to the roadmap viewer](epics/E03-roadmap-viewer/T02-apply-fradelli-logo.md) | PB-E03-T01 |
| PB-E03-T03 | DONE | — | [Add the project map view to the roadmap viewer](epics/E03-roadmap-viewer/T03-add-project-map-view.md) | PB-E03-T01 |
| PB-E03-T04 | DONE | — | [Use the design system tokens in the roadmap viewer](epics/E03-roadmap-viewer/T04-use-design-system-tokens.md) | PB-E03-T01 |
| PB-E03-T05 | DONE | — | [Use Lucide icons in the roadmap viewer](epics/E03-roadmap-viewer/T05-use-lucide-icons.md) | PB-E03-T01 |
| PB-E03-T06 | DONE | — | [Reload the roadmap viewer on code changes and open it to the local network](epics/E03-roadmap-viewer/T06-reload-viewer-and-open-local-network.md) | PB-E03-T01 |
| PB-E03-T07 | DONE | — | [Define the operational viewer contract](epics/E03-roadmap-viewer/T07-design-visual-map-for-developers.md) | PB-E03-T03 |
| PB-E03-T08 | DONE | — | [Use design system components in the roadmap viewer](epics/E03-roadmap-viewer/T08-use-design-system-components.md) | PB-E03-T07, DS-E01-T06, DS-E02-T09, DS-E02-T10, DS-E02-T11, DS-E02-T12 |
| PB-E03-T09 | DONE | — | [Unify task eligibility and recommendation rules](epics/E03-roadmap-viewer/T09-unify-task-eligibility.md) | PB-E03-T07 |
| PB-E03-T10 | DONE | — | [Model operational conditions](epics/E03-roadmap-viewer/T10-model-operational-conditions.md) | PB-E03-T09 |
| PB-E03-T11 | DONE | — | [Generate contextual task prompts](epics/E03-roadmap-viewer/T11-generate-contextual-task-prompts.md) | PB-E03-T10 |
| PB-E03-T12 | DONE | — | [Build the operational dashboard and task panel](epics/E03-roadmap-viewer/T12-build-operational-dashboard.md) | PB-E03-T08, PB-E03-T11 |
| PB-E03-T13 | DONE | — | [Add the task dependency graph](epics/E03-roadmap-viewer/T13-add-task-dependency-graph.md) | PB-E03-T12 |
| PB-E03-T14 | CANCELLED | — | [Complete live snapshot recovery and verification](epics/E03-roadmap-viewer/T14-verify-live-operational-updates.md) | PB-E03-T13 |
| PB-E03-T15 | DONE | — | [Align the viewer visual details with the design system](epics/E03-roadmap-viewer/T15-align-viewer-visual-details.md) | PB-E03-T12 |
| PB-E03-T16 | DONE | — | [Use the design system lilac tone for the Blocked badge](epics/E03-roadmap-viewer/T16-use-design-system-lilac-badge.md) | DS-E02-T13 |
| PB-E03-T17 | DONE | — | [Organize the document library](epics/E03-roadmap-viewer/T17-organize-document-library.md) | — |
| PB-E03-T18 | DONE | — | [Show epic progress on the map](epics/E03-roadmap-viewer/T18-show-epic-progress-on-map.md) | — |
| PB-E03-T19 | DONE | — | [Use a glass background for the viewer tooltips](epics/E03-roadmap-viewer/T19-use-glass-tooltip.md) | — |
| PB-E03-T20 | CANCELLED | — | [Show the business rules in the viewer](epics/E03-roadmap-viewer/T20-show-business-rules.md) | PB-E02-T14 |
| PB-E03-T21 | DONE | — | [Add project pages with the brand kit and the design system](epics/E03-roadmap-viewer/T21-add-project-pages.md) | — |
| PB-E03-T22 | DONE | — | [Show brand kit variants](epics/E03-roadmap-viewer/T22-show-brand-kit-variants.md) | — |
| PB-E04-T01 | DONE | — | [Add priority levels to roadmap tasks](epics/E04-task-priority/T01-add-task-priority.md) | — |
| PB-E04-T02 | DONE | — | [Show task priority in the roadmap viewer](epics/E04-task-priority/T02-show-priority-in-viewer.md) | PB-E04-T01 |
| PB-E05-T01 | DONE | — | [Define the delivery pipeline contract](epics/E05-delivery-pipeline/T01-define-delivery-pipeline-contract.md) | — |
| PB-E05-T02 | DONE | — | [Check the skills by script](epics/E05-delivery-pipeline/T02-check-skills-by-script.md) | PB-E05-T01 |
| PB-E05-T03 | DONE | — | [Create the skills that write a brief, plan a task, and refine it](epics/E05-delivery-pipeline/T03-create-task-planning-skills.md) | PB-E05-T02 |
| PB-E05-T04 | DONE | — | [Create the skills that map a repository, start a task, and finish it](epics/E05-delivery-pipeline/T04-create-start-and-finish-skills.md) | PB-E05-T02 |
| PB-E05-T05 | DONE | — | [Create the skills that plan, implement, and verify a change](epics/E05-delivery-pipeline/T05-create-change-skills.md) | PB-E05-T04 |
| PB-E05-T06 | DONE | — | [Create the skills that write tests and documentation](epics/E05-delivery-pipeline/T06-create-test-and-documentation-skills.md) | PB-E05-T05 |
| PB-E05-T07 | DONE | — | [Create the skills that write the changelog and open the pull request](epics/E05-delivery-pipeline/T07-create-changelog-and-pull-request-skills.md) | PB-E05-T04, PB-E02-T09 |
| PB-E05-T08 | DONE | — | [Create the pull request review skill](epics/E05-delivery-pipeline/T08-create-review-skill.md) | PB-E05-T02, PB-E02-T09 |
| PB-E05-T09 | DONE | — | [Create the delivery orchestrator](epics/E05-delivery-pipeline/T09-create-delivery-orchestrator.md) | PB-E05-T02 |
| PB-E05-T10 | DONE | — | [Apply the findings of the pilot delivery](epics/E05-delivery-pipeline/T10-apply-pilot-findings.md) | KZ-E12-T22 |
| PB-E05-T11 | PLANNED | P2 | [Create the frontend and design system skills](epics/E05-delivery-pipeline/T11-create-frontend-skills.md) | PB-E05-T06, PB-E05-T10, PB-E02-T03 |
| PB-E05-T12 | PLANNED | P3 | [Create the C# API standard](epics/E05-delivery-pipeline/T12-create-csharp-api-standard.md) | PB-E02-T03, SU-E04-T02 |
| PB-E05-T13 | PLANNED | P3 | [Create the C# API skills](epics/E05-delivery-pipeline/T13-create-csharp-skills.md) | PB-E05-T06, PB-E05-T10, PB-E05-T12, SU-E04-T02 |
| PB-E05-T14 | DONE | — | [Create backend mapping and migration planning skills](epics/E05-delivery-pipeline/T14-create-backend-planning-skills.md) | PB-E05-T02, PB-E05-T03 |
| PB-E05-T15 | DONE | — | [Add the fast track and sync main after a merge](epics/E05-delivery-pipeline/T15-add-fast-track-and-main-sync.md) | — |
| PB-E05-T16 | DONE | — | [Add a React frontend review checklist](epics/E05-delivery-pipeline/T16-add-react-frontend-review-checklist.md) | — |
| PB-E05-T27 | READY | P1 | [Add the creative prompt skills to Fradelli](epics/E05-delivery-pipeline/T27-add-creative-prompt-skills.md) | — |
| PB-E05-T28 | READY | P1 | [Prove that shared screens and components are really shared](epics/E05-delivery-pipeline/T28-prove-shared-screens.md) | PB-E02-T16 |
| PB-E05-T29 | READY | P1 | [Reuse the current flow before proposing an interface](epics/E05-delivery-pipeline/T29-reuse-current-flow.md) | PB-E02-T16 |
| PB-E05-T30 | READY | P1 | [Correct the reuse skill after its first delivery](epics/E05-delivery-pipeline/T30-correct-reuse-skill.md) | PB-E02-T16 |
| PB-E05-T31 | READY | P1 | [Block a delivery with an unexplained difference](epics/E05-delivery-pipeline/T31-block-unexplained-differences.md) | PB-E02-T16 |
| PB-E05-T32 | READY | P1 | [Create the database check skill](epics/E05-delivery-pipeline/T32-create-database-check-skill.md) | PB-E02-T16 |
| PB-E06-T01 | DONE | — | [Define the board architecture and data model](epics/E06-playbook-board/T01-define-board-architecture.md) | — |
| PB-E06-T02 | DONE | — | [Create the board API foundation](epics/E06-playbook-board/T02-create-board-api-foundation.md) | PB-E06-T01 |
| PB-E06-T03 | DONE | — | [Add accounts and password sign-in to the board API](epics/E06-playbook-board/T03-add-accounts-and-password-sign-in.md) | PB-E06-T02 |
| PB-E06-T04 | DONE | — | [Create the board web app with sign-in](epics/E06-playbook-board/T04-create-board-web-app.md) | PB-E06-T03 |
| PB-E06-T05 | PLANNED | P2 | [Publish the board on the VPS](epics/E06-playbook-board/T05-publish-board-on-vps.md) | PB-E06-T04, Owner finishes the VPS configuration, Owner confirms the board address and the database and backup locations |
| PB-E06-T06 | DONE | — | [Add the work item tables and the roadmap importer](epics/E06-playbook-board/T06-import-roadmap-into-database.md) | PB-E06-T02 |
| PB-E06-T07 | DONE | — | [Add the Work page with its list and items to the board](epics/E06-playbook-board/T07-show-work-items-in-board.md) | PB-E06-T04, PB-E06-T06 |
| PB-E06-T08 | PLANNED | P2 | [Add the Library page to the board](epics/E06-playbook-board/T08-show-documents-and-projects.md) | PB-E06-T07 |
| PB-E06-T09 | DONE | — | [Add status, priority, and order changes to the board](epics/E06-playbook-board/T09-move-tasks-between-columns.md) | PB-E06-T18 |
| PB-E06-T10 | PLANNED | P2 | [Add the creation and editing of epics, stories, and tasks](epics/E06-playbook-board/T10-create-and-edit-items.md) | PB-E06-T09, PB-E06-T19 |
| PB-E06-T11 | PLANNED | P2 | [Add dependencies, conditions, and comments to the board](epics/E06-playbook-board/T11-add-dependencies-conditions-comments.md) | PB-E06-T10 |
| PB-E06-T12 | PLANNED | P2 | [Add live updates to open board pages](epics/E06-playbook-board/T12-add-live-updates.md) | PB-E06-T11 |
| PB-E06-T13 | PLANNED | P2 | [Add the Administration page to the board](epics/E06-playbook-board/T13-add-administration-page.md) | PB-E06-T04, PB-E06-T06 |
| PB-E06-T14 | PLANNED | P2 | [Create the board command-line client for agents](epics/E06-playbook-board/T14-create-board-cli.md) | PB-E06-T11, PB-E06-T13 |
| PB-E06-T15 | PLANNED | P2 | [Change the skills and rules to use the board](epics/E06-playbook-board/T15-move-skills-to-board.md) | PB-E06-T14 |
| PB-E06-T16 | PLANNED | P2 | [Move the roadmap to the board](epics/E06-playbook-board/T16-move-roadmap-to-board.md) | PB-E06-T05, PB-E06-T08, PB-E06-T12, PB-E06-T15, PB-E06-T21, PB-E06-T22, PB-E06-T23, PB-E06-T24, PB-E06-T25, Owner authorizes the freeze and the move |
| PB-E06-T17 | PLANNED | P2 | [Remove the roadmap Markdown and the viewer](epics/E06-playbook-board/T17-remove-roadmap-markdown.md) | PB-E06-T16, Owner confirms that the board replaced the Markdown in daily use |
| PB-E06-T18 | DONE | — | [Add the Now and Board views to the Work page](epics/E06-playbook-board/T18-add-now-and-board-views.md) | PB-E06-T07 |
| PB-E06-T19 | DONE | — | [Add the Map view to the Work page](epics/E06-playbook-board/T19-add-map-view.md) | PB-E06-T18 |
| PB-E06-T20 | PLANNED | P2 | [Add the old IDs and the conversion files to the roadmap import](epics/E06-playbook-board/T20-add-former-ids-and-conversion-files.md) | PB-E06-T07 |
| PB-E06-T21 | PLANNED | P2 | [Define the new epics, stories, and tasks of Suna](epics/E06-playbook-board/T21-define-suna-reorganization.md) | PB-E06-T20 |
| PB-E06-T22 | PLANNED | P2 | [Define the new epics, stories, and tasks of Kaizen](epics/E06-playbook-board/T22-define-kaizen-reorganization.md) | PB-E06-T21 |
| PB-E06-T23 | PLANNED | P2 | [Define the new epics, stories, and tasks of the design system](epics/E06-playbook-board/T23-define-design-system-reorganization.md) | PB-E06-T21 |
| PB-E06-T24 | PLANNED | P2 | [Define the new epics, stories, and tasks of the playbook](epics/E06-playbook-board/T24-define-playbook-reorganization.md) | PB-E06-T21 |
| PB-E06-T25 | PLANNED | P2 | [Define the new epics, stories, and tasks of the portfolio](epics/E06-playbook-board/T25-define-portfolio-reorganization.md) | PB-E06-T21 |
| PB-E06-T26 | READY | P1 | [Use the design system components in the board pages](epics/E06-playbook-board/T26-use-design-system-components.md) | PB-E06-T09 |
