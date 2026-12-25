# KZ-E00 — Repository governance

## Expected outcome
Public repository with governed branches, documentation, content publication, and deliveries, plus a traceable private origin for the legacy repository, with documentation contracts maintained as the application evolves.

## Scope
- Visibility and local clone.
- Integration, staging, and production branches.
- Root contract and task system.
- PR standard and progressive CI/CD governance.
- Provenance of the legacy repository.
- Minimal context and an executable roadmap before the MVP.
- Migration of the development agent to Claude, repository hygiene, and CI gates (audit of 2026-11-23).
- Local and post-merge CI parity and CI setup reuse (sweep of 2026-11-24).
- Pre-commit code gate, with the same validations as the Suna frontend.
- Repository map and entry points of the delivery pipeline.
- Local playbook path aligned with the grouped workspace.
- Kaizen business rules published in the playbook under `projects/kaizen/business-rules/`, and linked from the app.

## Out of scope
- Migration of personal data.
- Application code, Vercel, or database; code fixes from the audit belong to [KZ-E12](../E12-code-health/README.md).

## Order
| Task | Depends on | Outcome |
| --- | --- | --- |
| KZ-E00-T01 | — | Repository and branches initialized |
| KZ-E00-T02 | — | Canceled: repository public by decision |
| KZ-E00-T03 | KZ-E00-T01 | Root contract created |
| KZ-E00-T04 | KZ-E00-T03 | Operational roadmap created |
| KZ-E00-T06 | KZ-E00-T04 | Delivery governance adapted |
| KZ-E00-T05 | KZ-E00-T04, KZ-E00-T06 | Legacy origin recorded |
| KZ-E00-T07 | KZ-E03-T05 | Context optimized and dependencies cleaned up |
| KZ-E00-T08 | KZ-E00-T07 | Documentation consolidated and Codex targeted context |
| [KZ-E00-T09](T09-standardize-documentation.md) | KZ-E00-T08 | Existing documentation standardized and verifiable by script |
| [KZ-E00-T10](T10-create-local-roadmap-view.md) | KZ-E00-T09 | Roadmap, tasks, and documents browsable on a local page |
| [KZ-E00-T11](T11-apply-design-system-to-roadmap-view.md) | KZ-E00-T10 | Roadmap view with the design system and the Kaizen logo |
| [KZ-E00-T12](T12-migrate-agent-governance-to-claude.md) | — | Claude as the only agent, with no Codex-exclusive rule |
| [KZ-E00-T13](T13-remove-unused-repository-artifacts.md) | KZ-E00-T12 | Repository without artifacts and files that have no consumer |
| [KZ-E00-T14](T14-analyze-documentation-for-claude.md) | KZ-E00-T12 | Approved plan for documentation optimized for Claude |
| [KZ-E00-T15](T15-apply-approved-documentation-reorganization.md) | KZ-E00-T14 | Documentation reorganized according to the plan |
| [KZ-E00-T16](T16-strengthen-ci-gates.md) | — | Remote CI with the same gates as `pnpm run ci` |
| [KZ-E00-T17](T17-point-repository-to-playbook.md) | PB-E01-T02, PB-E01-T04 | Kaizen uses the playbook as its only roadmap |
| [KZ-E00-T18](T18-adopt-english-only-rule.md) | KZ-E00-T17 | Repository written in English, except end-user copy |
| [KZ-E00-T19](T19-reorganize-scripts-by-purpose.md) | KZ-E00-T13, KZ-E00-T18 | Scripts grouped by purpose |
| [KZ-E00-T20](T20-make-local-ci-match-remote.md) | — | `pnpm run ci` runs the remote gates and fails early when a prerequisite is missing |
| [KZ-E00-T21](T21-run-ci-after-merge.md) | KZ-E00-T23 | Merged results on `develop` and `main` are validated by CI |
| [KZ-E00-T22](T22-extract-ci-setup-action.md) | KZ-E00-T21 | One composite action holds the CI setup used by every job |
| [KZ-E00-T23](T23-adopt-develop-and-main-release-flow.md) | PB-E02-T07, Maintainer points the preview and production deployments to the new branches | Preview on `develop`, production on `main`, changelog dated on each release |
| [KZ-E00-T24](T24-accept-codex-branches.md) | PB-E02-T08 | Governance accepts `claude/` and `codex/` task branches |
| [KZ-E00-T25](T25-add-pre-commit-gate.md) | — | Commits with lint or type errors are rejected locally |
| [KZ-E00-T26](T26-remove-manual-input-templates.md) | — | Repository without the root `templates/` folder |
| [KZ-E00-T27](T27-add-repository-map-and-delivery-entry-points.md) | PB-E05-T09 | Sessions in this repository reach the shared delivery pipeline |
| [KZ-E00-T28](T28-update-local-playbook-path.md) | — | Kaizen resolves the playbook clone from the grouped local workspace |
| [KZ-E00-T29](T29-publish-kaizen-business-rules.md) | PB-E00-T03, Owner approves the Kaizen rules review | Approved Kaizen business rules live in `projects/kaizen/business-rules/` |
| [KZ-E00-T30](T30-link-kaizen-to-business-rules.md) | KZ-E00-T29 | Kaizen links to the live rules and pins the revision it implements |
| [KZ-E00-T31](T31-require-lint-and-structure-gates-for-tooling.md) | — | A `tooling` delivery runs the lint and the structure check before its pull request |

Status lives only in the project `README.md`.

## Closing criteria
- [x] Public exposure has an explicit policy and a restrictive default.
- [x] Provenance points to an immutable base commit of the private legacy.
- [x] KZ-E01-T01 is eligible to choose the final snapshot.
- [ ] KZ-E00-T12 to KZ-E00-T16 are `DONE` or `CANCELLED` by a recorded decision (reopened on 2026-11-23 by the technical audit).
