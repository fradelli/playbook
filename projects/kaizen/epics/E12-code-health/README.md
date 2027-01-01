# KZ-E12 — Technical code health

## Expected outcome
Application code aligned with the target architecture, with boundaries, validation, state, security, and tests fixed based on the technical audit of 2026-11-23 on `developer` (`364c71f`).

## Scope
- Dependencies, configuration, and security headers.
- Boundaries between app, application, domain, and data in the schedule and in workouts.
- Single Zod schemas shared between client and server, and typed errors.
- Decision on and adoption of global state and form patterns.
- Strict TypeScript, E2E tests, and folder organization.
- Findings of the 2026-11-24 sweep: merged coverage, type-aware and accessibility lint, foreign key indexes, oversized components, the foundations route, and dependency triage.
- Gaps in the layer boundary validator, found on 2026-12-01.

## Out of scope
- New product features.
- Governance, documentation, and CI, handled in KZ-E00.
- The Mira migration, which continues in KZ-E10-T09.

## Order
| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E12-T01](T01-sanitize-dependencies-and-overrides.md) | KZ-E00-T13 | Dependencies with exact versions and valid overrides |
| [KZ-E12-T02](T02-add-security-headers-and-route-states.md) | — | Security headers and error and loading pages |
| [KZ-E12-T03](T03-align-schedule-with-architecture-boundaries.md) | — | Schedule with a use case, an action in order, and no internal REST |
| [KZ-E12-T04](T04-unify-zod-schemas.md) | KZ-E12-T03 | One schema per contract, shared between client and server |
| [KZ-E12-T05](T05-replace-text-errors-with-typed-codes.md) | KZ-E12-T04 | Errors by code, translated only in the UI |
| [KZ-E12-T06](T06-remove-duplicate-refresh-after-mutations.md) | — | A single route refresh after each mutation |
| [KZ-E12-T07](T07-split-training-repository.md) | KZ-E12-T05 | Workout repository split and rules in the domain |
| [KZ-E12-T08](T08-decide-state-and-form-patterns.md) | — | Decision on Zustand recorded |
| [KZ-E12-T09](T09-migrate-client-caches-to-approved-store.md) | KZ-E12-T08 | Schedule caches and workout draft in the approved store |
| [KZ-E12-T10](T10-migrate-activity-form-to-approved-pattern.md) | KZ-E12-T36, KZ-E10-T16 is in developer | Activity form in the approved pattern |
| [KZ-E12-T11](T11-tighten-typescript-strictness.md) | KZ-E12-T07 | Extra strict TypeScript options enabled |
| [KZ-E12-T12](T12-create-critical-e2e-tests.md) | KZ-E12-T02 | Critical journeys covered by Playwright |
| [KZ-E12-T13](T13-standardize-imports-and-feature-folders.md) | KZ-E12-T09 | Uniform imports and folder structure |
| [KZ-E12-T14](T14-report-integration-coverage.md) | — | Coverage counts both suites and the floor reflects it |
| [KZ-E12-T15](T15-split-schedule-writer.md) | KZ-E12-T03 | One handler per schedule command |
| [KZ-E12-T16](T16-move-schedule-materialization-to-domain.md) | — | Day materialization rules live in the domain with unit tests |
| [KZ-E12-T17](T17-enable-typed-and-accessibility-lint.md) | — | Lint catches unhandled promises and common accessibility errors |
| [KZ-E12-T18](T18-add-foreign-key-indexes.md) | — | Every foreign key has a leading index |
| [KZ-E12-T19](T19-decide-foundations-route-exposure.md) | — | `/foundations` behaves as the owner decided in each environment |
| [KZ-E12-T20](T20-split-oversized-training-components.md) | KZ-E12-T13 | The three largest training components are under 200 lines |
| [KZ-E12-T21](T21-triage-dependency-updates.md) | KZ-E12-T01 | No stale Dependabot pull request and a plan for each major upgrade |
| [KZ-E12-T22](T22-close-layer-validator-gaps.md) | KZ-E00-T27, PB-E05-T03, PB-E05-T05, PB-E05-T06, PB-E05-T07, PB-E05-T08 | The layer check rejects every import the architecture forbids |
| [KZ-E12-T23](T23-remediate-semver-advisory.md) | — | The dependency audit passes on `developer` without the semver 6.3.1 advisory |
| [KZ-E12-T24](T24-remediate-vite-advisory.md) | — | The dependency audit passes on `developer` without the vite 8.2.4 advisory |
| [KZ-E12-T25](T25-seed-the-exercise-library-without-import.md) | KZ-E06-T34 | One shared exercise library, independent of the plan import |
| [KZ-E12-T26](T26-remove-the-repository-plan-import.md) | KZ-E06-T34, KZ-E07-T06, KZ-E12-T25, KZ-E17-T09 | No plan import from repository files and no table that only served it |
| [KZ-E12-T27](T27-remediate-mysql2-advisory.md) | — | The dependency audit passes on `developer` without the mysql2 3.24.4 advisory |
| [KZ-E12-T28](T28-match-loading-screens-to-pages.md) | DS-E02-T21 | Each loading screen has the shape of its page |
| [KZ-E12-T29](T29-share-dialogs-messages-and-route-errors.md) | — | Confirmations, action messages, and page errors look and work the same in every feature |
| [KZ-E12-T30](T30-share-the-plan-list.md) | KZ-E12-T29 | The lists of training and nutrition plans are the same page with different data |
| [KZ-E12-T31](T31-rename-plans-to-programs.md) | KZ-E12-T30 | The interface says "Programa", and "Plano" is free for paid subscriptions |
| [KZ-E12-T32](T32-remove-unused-workout-rules.md) | KZ-E06-T34, KZ-E06-T41, KZ-E06-T47 | Workout code has no field, status, or rule that nothing uses |
| [KZ-E12-T33](T33-store-workout-data-in-checked-columns.md) | KZ-E12-T25, KZ-E12-T26 | The database checks names, doses, and guidance, and each is stored in one place |
| [KZ-E12-T34](T34-remove-old-workout-record-tables.md) | KZ-E12-T26 | Workout records live only in the activity tables |
| [KZ-E12-T35](T35-change-warm-up-and-workout-texts.md) | KZ-E12-T31 | The interface says "Aquecimento" for a warm-up and "Treino" for a workout of the program |
| [KZ-E12-T36](T36-add-form-foundation.md) | — | One way to build a form, with the error at the field before saving |
| [KZ-E12-T37](T37-show-field-errors-in-program-and-workout.md) | KZ-E12-T36, KZ-E06-T31, KZ-E10-T15 | The workout screen says which field is wrong and why, instead of a count |
| [KZ-E12-T38](T38-show-field-errors-in-running-workout.md) | KZ-E12-T37, KZ-E06-T54 is in developer, KZ-E10-T16 is in developer | Recording, correcting, and finishing a workout point to the field |
| [KZ-E12-T39](T39-migrate-nutrition-forms.md) | KZ-E12-T36, KZ-E10-T16 is in developer | The nutrition forms use the shared field errors |
| [KZ-E12-T40](T40-migrate-schedule-forms.md) | KZ-E12-T36, KZ-E10-T15 | The task and name forms of the schedule use the shared field errors |
| [KZ-E12-T41](T41-remediate-lint-advisories.md) | — | The dependency audit passes on `developer` without the advisories of 2026-12 |
| [KZ-E12-T42](T42-add-interface-evidence-check.md) | PB-E05-T28 | A pull request with interface code shows who builds each shared component and that the screen stays |
| [KZ-E12-T43](T43-remove-schedule-history-tables.md) | — | The schedule stores only its current data, without history that no screen reads |

Status lives only in the project `README.md`.

## Closing criteria
- [ ] All required tasks are `DONE` or `CANCELLED` by a recorded decision.
- [ ] `docs/architecture/TARGET-ARCHITECTURE.md` reflects the decisions made in the epic.
- [ ] `pnpm run ci` passes with the new gates.
