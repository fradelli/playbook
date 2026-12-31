# Design system roadmap

Canonical status of every `DS-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md). [Overview by area](OVERVIEW.md).

Imported on 2026-11-23 by [PB-E01-T01](../playbook/epics/E01-project-migration/T01-import-design-system-roadmap.md) from the audit of `fradelli/design-system` at `145bb6e`. Statuses are kept as in the source.

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| DS-E00 | IN_PROGRESS | [Repository governance](epics/E00-repository-governance/README.md) | Roadmap, Claude contract, current documentation, and reliable gates |
| DS-E01 | IN_PROGRESS | [Package contract](epics/E01-package-contract/README.md) | Real peers, derived checks, generated theme, and coverage |
| DS-E02 | IN_PROGRESS | [Component quality](epics/E02-component-quality/README.md) | Accessible, consistent, and cataloged components |
| DS-E03 | READY | [Mira adoption](epics/E03-mira-adoption/README.md) | Every component follows a Mira recipe or a recorded exception |
| DS-E04 | IN_PROGRESS | [Consumer release](epics/E04-consumer-release/README.md) | One published version adopted by every consumer |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| DS-E00-T01 | DONE | — | [Create the roadmap system](epics/E00-repository-governance/T01-create-roadmap-system.md) | — |
| DS-E00-T02 | READY | P2 | [Ignore local agent artifacts](epics/E00-repository-governance/T02-ignore-local-agent-artifacts.md) | — |
| DS-E00-T03 | DONE | — | [Migrate agent governance to Claude](epics/E00-repository-governance/T03-migrate-agent-governance-to-claude.md) | DS-E00-T01 |
| DS-E00-T04 | DONE | — | [Update stale documentation](epics/E00-repository-governance/T04-update-stale-documentation.md) | — |
| DS-E00-T05 | READY | P2 | [Reorganize documentation for Claude](epics/E00-repository-governance/T05-reorganize-documentation-for-claude.md) | DS-E00-T03, DS-E00-T04 |
| DS-E00-T06 | READY | P2 | [Streamline the quality gates](epics/E00-repository-governance/T06-streamline-quality-gates.md) | — |
| DS-E00-T07 | CANCELLED | — | [Validate the roadmap by script](epics/E00-repository-governance/T07-validate-roadmap-by-script.md) | DS-E00-T01 |
| DS-E00-T08 | DONE | — | [Point the repository to the playbook](epics/E00-repository-governance/T08-point-repository-to-playbook.md) | PB-E01-T01 |
| DS-E00-T09 | DONE | — | [Raise the dependency audit gate to moderate](epics/E00-repository-governance/T09-raise-dependency-audit-gate.md) | — |
| DS-E00-T10 | READY | P3 | [Type-check the repository scripts](epics/E00-repository-governance/T10-type-check-repository-scripts.md) | — |
| DS-E00-T11 | DONE | — | [Run CI on the version pull request without manual approval](epics/E00-repository-governance/T11-run-ci-on-version-pull-request.md) | — |
| DS-E00-T12 | READY | P3 | [Add the breaking change checklist to the release review](epics/E00-repository-governance/T12-add-breaking-change-checklist.md) | PB-E02-T09 |
| DS-E00-T13 | PLANNED | P2 | [Add the repository map and the delivery entry points](epics/E00-repository-governance/T13-add-repository-map-and-delivery-entry-points.md) | PB-E05-T10 |
| DS-E00-T14 | DONE | — | [Remediate the vite and parse5 audit advisories](epics/E00-repository-governance/T14-remediate-vite-advisory.md) | — |
| DS-E00-T15 | READY | P1 | [Fix the ws and glob audit advisories](epics/E00-repository-governance/T15-fix-ws-and-glob-advisories.md) | — |
| DS-E01-T01 | DONE | — | [Require the Tailwind CSS peer dependency](epics/E01-package-contract/T01-require-tailwind-peer.md) | — |
| DS-E01-T02 | READY | P2 | [Derive export lists from one source](epics/E01-package-contract/T02-derive-export-lists-from-one-source.md) | — |
| DS-E01-T03 | PLANNED | P2 | [Generate the Tailwind theme from tokens](epics/E01-package-contract/T03-generate-theme-from-tokens.md) | DS-E03-T02 |
| DS-E01-T04 | READY | P2 | [Enable coverage with thresholds](epics/E01-package-contract/T04-enable-coverage-thresholds.md) | — |
| DS-E01-T05 | READY | P3 | [Plan the development dependency major upgrades](epics/E01-package-contract/T05-plan-development-dependency-upgrades.md) | DS-E00-T09 |
| DS-E01-T06 | DONE | — | [Publish the package for installation without a token](epics/E01-package-contract/T06-install-without-token.md) | — |
| DS-E01-T07 | DONE | — | [Make the public npm release rerunnable](epics/E01-package-contract/T07-make-public-npm-release-rerunnable.md) | — |
| DS-E01-T08 | IN_PROGRESS | P1 | [Publish to public npm without a stored token](epics/E01-package-contract/T08-publish-to-npm-without-token.md) | — |
| DS-E02-T01 | DONE | — | [Fix the menu shortcut highlight](epics/E02-component-quality/T01-fix-menu-shortcut-highlight.md) | — |
| DS-E02-T02 | DONE | — | [Require accessible close labels](epics/E02-component-quality/T02-require-accessible-close-labels.md) | — |
| DS-E02-T03 | DONE | — | [Resolve the dark variant and CSS layers](epics/E02-component-quality/T03-resolve-dark-variant-and-css-layers.md) | — |
| DS-E02-T04 | DONE | — | [Add semantic tokens for pastel colors](epics/E02-component-quality/T04-add-semantic-pastel-tokens.md) | — |
| DS-E02-T05 | READY | P2 | [Complete stories and standardize naming](epics/E02-component-quality/T05-complete-stories-and-naming.md) | — |
| DS-E02-T06 | PLANNED | P3 | [Evaluate visual regression testing](epics/E02-component-quality/T06-evaluate-visual-regression.md) | DS-E02-T05 |
| DS-E02-T07 | READY | P2 | [Lint React hooks and JSX accessibility](epics/E02-component-quality/T07-lint-react-hooks-and-accessibility.md) | — |
| DS-E02-T08 | READY | P3 | [Record the Button cursor change](epics/E02-component-quality/T08-record-button-cursor-change.md) | — |
| DS-E02-T09 | DONE | — | [Add the Mira form and selection recipes](epics/E02-component-quality/T09-add-form-and-selection-recipes.md) | — |
| DS-E02-T10 | DONE | — | [Add the Mira navigation and display recipes](epics/E02-component-quality/T10-add-navigation-and-display-recipes.md) | DS-E02-T09 |
| DS-E02-T11 | DONE | — | [Add a stacked distribution bar](epics/E02-component-quality/T11-add-distribution-bar.md) | DS-E02-T10 |
| DS-E02-T12 | DONE | — | [Export the complete Lucide catalog](epics/E02-component-quality/T12-export-complete-lucide-catalog.md) | — |
| DS-E02-T13 | BLOCKED | P3 | [Collect design system improvements found by the roadmap viewer](epics/E02-component-quality/T13-collect-roadmap-viewer-improvements.md) | DS-E02-T20 |
| DS-E02-T14 | READY | P3 | [Add a font size token below `xs`](epics/E02-component-quality/T14-add-font-size-token-below-xs.md) | — |
| DS-E02-T15 | READY | P3 | [Add a Card surface that uses the page background](epics/E02-component-quality/T15-add-card-background-surface.md) | — |
| DS-E02-T16 | READY | P3 | [Add an opt-in attribute that turns motion off](epics/E02-component-quality/T16-add-opt-in-static-motion.md) | — |
| DS-E02-T17 | READY | P2 | [Brighten the filled button tones](epics/E02-component-quality/T17-brighten-filled-button-tones.md) | — |
| DS-E02-T18 | READY | P3 | [Add a caption type token and an interactive Card state](epics/E02-component-quality/T18-add-caption-token-and-interactive-card.md) | — |
| DS-E02-T19 | DONE | — | [Use the light neutral for the primary color and the focus ring](epics/E02-component-quality/T19-use-neutral-focus-and-primary.md) | — |
| DS-E02-T20 | DONE | — | [Complete the category palette and add four colors](epics/E02-component-quality/T20-complete-category-palette.md) | — |
| DS-E02-T21 | DONE | — | [Give components their own loading skeleton](epics/E02-component-quality/T21-add-component-skeletons.md) | — |
| DS-E02-T22 | DONE | — | [Add a decorative vivid shade to every category color](epics/E02-component-quality/T22-add-decorative-vivid-shade.md) | — |
| DS-E02-T23 | DONE | — | [Fix the race in the Select stories that reopen the listbox](epics/E02-component-quality/T23-fix-select-reopen-race.md) | — |
| DS-E02-T24 | PLANNED | P1 | [Add a ghost variant to the text fields](epics/E02-component-quality/T24-add-ghost-fields.md) | — |
| DS-E02-T25 | READY | P1 | [Fix dragging an item inside a dialog](epics/E02-component-quality/T25-fix-drag-inside-dialog.md) | Maintainer merges the version PR |
| DS-E02-T26 | PLANNED | P2 | [Add a 44 px touch area to the icon sizes of Button](epics/E02-component-quality/T26-add-icon-button-touch-area.md) | Maintainer merges the version PR |
| DS-E03-T01 | READY | P2 | [Record the Mira-only component decision](epics/E03-mira-adoption/T01-record-mira-only-adr.md) | — |
| DS-E03-T02 | PLANNED | P2 | [Add shadcn token aliases and recipe configuration](epics/E03-mira-adoption/T02-add-shadcn-token-aliases.md) | DS-E03-T01 |
| DS-E03-T03 | PLANNED | P2 | [Migrate overlays to Base UI Mira](epics/E03-mira-adoption/T03-migrate-overlays-to-mira.md) | DS-E03-T01, DS-E03-T02 |
| DS-E03-T04 | PLANNED | P2 | [Migrate basic primitives to Mira](epics/E03-mira-adoption/T04-migrate-basic-primitives-to-mira.md) | DS-E03-T01, DS-E03-T02 |
| DS-E03-T05 | PLANNED | P2 | [Align adapted recipes with Mira](epics/E03-mira-adoption/T05-align-adapted-recipes.md) | DS-E03-T01, DS-E03-T02, DS-E02-T01 |
| DS-E03-T06 | CANCELLED | — | [Admit the Spinner and Empty recipes](epics/E03-mira-adoption/T06-admit-spinner-and-empty.md) | DS-E03-T01, DS-E03-T02 |
| DS-E03-T07 | PLANNED | P2 | [Replace PendingButton with Button and Spinner](epics/E03-mira-adoption/T07-replace-pending-button.md) | DS-E03-T05, DS-E02-T10 |
| DS-E03-T08 | PLANNED | P2 | [Replace LoadingRegion with Skeleton, Spinner, and Empty](epics/E03-mira-adoption/T08-replace-loading-region.md) | DS-E03-T04, DS-E02-T10 |
| DS-E03-T09 | PLANNED | P2 | [Replace StatusBadge with Badge variants](epics/E03-mira-adoption/T09-replace-status-badge.md) | DS-E03-T04 |
| DS-E03-T10 | PLANNED | P2 | [Replace NavigationItem with Button rendering a link](epics/E03-mira-adoption/T10-replace-navigation-item.md) | DS-E03-T05 |
| DS-E03-T11 | PLANNED | P2 | [Admit the Drawer recipe](epics/E03-mira-adoption/T11-admit-drawer-recipe.md) | DS-E03-T03, DS-E03-T05 |
| DS-E03-T12 | PLANNED | P3 | [Choose a single icon library](epics/E03-mira-adoption/T12-choose-single-icon-library.md) | DS-E03-T01 |
| DS-E04-T01 | PLANNED | P2 | [Publish the consolidated release](epics/E04-consumer-release/T01-publish-consolidated-release.md) | DS-E01-T01, DS-E02-T02, DS-E02-T03, DS-E03-T03, DS-E03-T04, DS-E03-T05, DS-E03-T07, DS-E03-T08, DS-E03-T09, DS-E03-T10, Maintainer merges the version PR |
| DS-E04-T02 | PLANNED | P2 | [Hand off the release to consumers](epics/E04-consumer-release/T02-hand-off-release-to-consumers.md) | DS-E04-T01 |
| DS-E04-T03 | DONE | — | [Publish a corrective release](epics/E04-consumer-release/T03-publish-corrective-release.md) | DS-E00-T11, DS-E01-T01, DS-E02-T01, DS-E02-T02, Maintainer merges the version PR |

When a public package change lands, the design system repository also needs a Changeset.
