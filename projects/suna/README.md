# Suna roadmap

Canonical status of every `SU-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md).

Approved product behavior: [Suna business rules](business-rules/README.md).

Stack of the API: [the C# decision](../../docs/decisions/suna-csharp-api.md).

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| SU-E00 | IN_PROGRESS | [Repository governance](epics/E00-repository-governance/README.md) | The Suna frontend takes tasks from the playbook and accepts Claude and Codex branches in CI |
| SU-E01 | READY | [Progressive web app](epics/E01-progressive-web-app/README.md) | Suna installs, works offline as its offline map allows, and notifies players through push |
| SU-E02 | IN_PROGRESS | [Design system alignment](epics/E02-design-system-alignment/README.md) | The Suna frontend uses the same design pattern as Kaizen |
| SU-E03 | READY | [Domain and hosting](epics/E03-domain-and-hosting/README.md) | Suna answers at `appsuna.com.br`, with TLS, on a VPS |
| SU-E04 | IN_PROGRESS | [C# API](epics/E04-csharp-api/README.md) | The frontend runs only on a C# API, and the NestJS API is retired |
| SU-E05 | PLANNED | [Player profile](epics/E05-player-profile/README.md) | Every player has a complete profile with a level for their sport |
| SU-E06 | PLANNED | [Sign-in and privacy](epics/E06-sign-in-and-privacy/README.md) | Every sign-in method works on the Suna domain, and the privacy policy is public |
| SU-E07 | PLANNED | [Organizations and Academies](epics/E07-organizations-and-academies/README.md) | People open and manage Organizations and Academies, each isolated from the others |
| SU-E08 | PLANNED | [Courts](epics/E08-courts/README.md) | An Organization registers its courts and decides which are active |
| SU-E09 | PLANNED | [Availability](epics/E09-availability/README.md) | An Organization publishes the times when each court can be reserved |
| SU-E10 | PLANNED | [Court discovery](epics/E10-court-discovery/README.md) | A player finds a court by sport, time, and price |
| SU-E11 | PLANNED | [Reservations](epics/E11-reservations/README.md) | A player reserves a court, and the Organization runs the reservation to its end |
| SU-E12 | PLANNED | [Manual payments](epics/E12-manual-payments/README.md) | An Organization or Academy records what was paid and what is late |
| SU-E13 | PLANNED | [Academy plans](epics/E13-academy-plans/README.md) | An Academy grants plans to players and controls their use |
| SU-E14 | PLANNED | [Open matches](epics/E14-open-matches/README.md) | A player creates a match, fills it, shares it, and closes it |
| SU-E15 | PLANNED | [Launch hardening](epics/E15-launch-hardening/README.md) | The complete MVP is proven safe, accessible, and operable |
| SU-E16 | IN_PROGRESS | [Frontend foundation](epics/E16-frontend-foundation/README.md) | The frontend has current libraries and the architecture and tools of Kaizen, adapted to a separate API |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| SU-E00-T01 | DONE | — | [Connect the Suna frontend to the playbook](epics/E00-repository-governance/T01-connect-frontend-to-playbook.md) | PB-E02-T08 |
| SU-E00-T02 | CANCELLED | — | [Connect the Suna API to the playbook](epics/E00-repository-governance/T02-connect-api-to-playbook.md) | PB-E02-T08 |
| SU-E00-T03 | DONE | — | [Add the pre-commit code gate](epics/E00-repository-governance/T03-add-pre-commit-gate.md) | SU-E00-T01, SU-E16-T02 |
| SU-E00-T04 | DONE | — | [Add the repository map and the delivery entry points](epics/E00-repository-governance/T04-add-repository-map-and-delivery-entry-points.md) | SU-E00-T01 |
| SU-E00-T05 | CANCELLED | — | [Link the Suna API to the playbook business rules](epics/E00-repository-governance/T05-link-api-to-business-rules.md) | PB-E00-T03, SU-E00-T02 |
| SU-E00-T06 | DONE | — | [Link the Suna frontend to the playbook business rules](epics/E00-repository-governance/T06-link-frontend-to-business-rules.md) | PB-E00-T03, SU-E00-T01 |
| SU-E00-T07 | DONE | — | [Translate the frontend documents to English](epics/E00-repository-governance/T07-translate-frontend-documents.md) | SU-E00-T01 |
| SU-E00-T08 | DONE | — | [Remediate the postcss-selector-parser advisory](epics/E00-repository-governance/T08-remediate-selector-parser-advisory.md) | SU-E00-T01 |
| SU-E00-T09 | DONE | — | [Adopt the develop and main release flow](epics/E00-repository-governance/T09-adopt-develop-and-main-release-flow.md) | PB-E02-T07 |
| SU-E01-T01 | READY | P0 | [Map every Suna area for offline use](epics/E01-progressive-web-app/T01-map-offline-areas.md) | — |
| SU-E01-T02 | PLANNED | P0 | [Plan the Suna offline work from the map](epics/E01-progressive-web-app/T02-plan-offline-work.md) | SU-E01-T01 |
| SU-E01-T03 | READY | P0 | [Make Suna installable](epics/E01-progressive-web-app/T03-make-suna-installable.md) | — |
| SU-E01-T04 | PLANNED | P0 | [Add the service worker and the offline app shell](epics/E01-progressive-web-app/T04-add-service-worker.md) | SU-E01-T01, SU-E01-T03, PB-E02-T06 |
| SU-E01-T05 | PLANNED | P0 | [Store push subscriptions and send notifications](epics/E01-progressive-web-app/T05-store-push-subscriptions.md) | SU-E01-T01, SU-E04-T03 |
| SU-E01-T06 | PLANNED | P0 | [Subscribe to push notifications](epics/E01-progressive-web-app/T06-subscribe-to-push.md) | SU-E01-T04, SU-E01-T05 |
| SU-E02-T01 | DONE | — | [Use the fonts and the icons of Kaizen](epics/E02-design-system-alignment/T01-replace-phosphor-with-lucide.md) | — |
| SU-E02-T02 | PLANNED | P3 | [Verify the design system adoption outside Chromium](epics/E02-design-system-alignment/T02-verify-design-system-adoption.md) | SU-E02-T05 |
| SU-E02-T03 | DONE | — | [Install `@fradelli/ui` 0.10.0 from public npm](epics/E02-design-system-alignment/T03-install-ui-0-10-0.md) | DS-E02-T19 |
| SU-E02-T04 | DONE | — | [Use the page structure of Kaizen](epics/E02-design-system-alignment/T04-use-kaizen-page-structure.md) | SU-E02-T01 |
| SU-E02-T05 | DONE | — | [Align the screens with Kaizen](epics/E02-design-system-alignment/T05-align-screens-with-kaizen.md) | SU-E02-T04 |
| SU-E02-T06 | DONE | — | [Remove the development block from the public home](epics/E02-design-system-alignment/T06-remove-development-block-from-home.md) | — |
| SU-E02-T07 | READY | P2 | [Replace the Suna logo with the approved kit](epics/E02-design-system-alignment/T07-adopt-approved-brand-kit.md) | — |
| SU-E02-T08 | READY | P1 | [Apply the Suna Solid brand kit](epics/E02-design-system-alignment/T08-apply-solid-brand-kit.md) | — |
| SU-E03-T01 | READY | P1 | [Connect the Suna domain to the VPS](epics/E03-domain-and-hosting/T01-connect-suna-domain.md) | — |
| SU-E04-T01 | DONE | — | [Create the C# API repository foundation](epics/E04-csharp-api/T01-bootstrap-api-repository.md) | Owner creates the API repository |
| SU-E04-T02 | DONE | — | [Serve the sports catalog from PostgreSQL](epics/E04-csharp-api/T02-serve-sports-catalog.md) | SU-E04-T01 |
| SU-E04-T03 | DONE | — | [Sign in with a magic link and keep sessions](epics/E04-csharp-api/T03-implement-magic-link-and-sessions.md) | SU-E04-T02 |
| SU-E04-T04 | DONE | — | [Sign in with Google](epics/E04-csharp-api/T04-implement-google-sign-in.md) | SU-E04-T03 |
| SU-E04-T05 | DONE | — | [Serve the player profile](epics/E04-csharp-api/T05-manage-player-profile.md) | SU-E04-T03 |
| SU-E04-T06 | DONE | — | [Link the C# API to the business rules](epics/E04-csharp-api/T06-link-api-to-business-rules.md) | PB-E00-T03, SU-E04-T01 |
| SU-E04-T07 | PLANNED | P1 | [Deploy the C# API to preview](epics/E04-csharp-api/T07-deploy-api-preview.md) | SU-E04-T03, Owner creates the preview host resources and secrets |
| SU-E04-T08 | PLANNED | P1 | [Move the frontend to the C# API](epics/E04-csharp-api/T08-move-frontend-to-api.md) | SU-E00-T01, SU-E04-T04, SU-E04-T05, SU-E04-T07, SU-E04-T10, SU-E16-T04 |
| SU-E04-T09 | PLANNED | P2 | [Retire the NestJS API](epics/E04-csharp-api/T09-retire-nestjs-api.md) | SU-E04-T08, Owner archives the repository and removes its hosting resources |
| SU-E04-T10 | DONE | — | [Close the parity gaps of the C# API](epics/E04-csharp-api/T10-close-parity-gaps.md) | SU-E04-T04, SU-E04-T05 |
| SU-E05-T01 | PLANNED | P2 | [Add level scales and saved levels per sport](epics/E05-player-profile/T01-add-level-scales.md) | SU-E04-T05 |
| SU-E05-T02 | PLANNED | P2 | [Build the player profile onboarding](epics/E05-player-profile/T02-build-profile-onboarding.md) | SU-E04-T08, SU-E05-T01 |
| SU-E05-T03 | PLANNED | P2 | [Build the player profile edit screen](epics/E05-player-profile/T03-build-profile-edit-screen.md) | SU-E05-T02 |
| SU-E06-T01 | PLANNED | P2 | [Send every sign-in to the right destination](epics/E06-sign-in-and-privacy/T01-unify-sign-in-destinations.md) | SU-E04-T08 |
| SU-E06-T02 | PLANNED | P2 | [Test sign-in and the expired session end to end](epics/E06-sign-in-and-privacy/T02-test-sign-in-and-expired-session.md) | SU-E06-T01 |
| SU-E06-T03 | PLANNED | P2 | [Configure Google and email for each environment](epics/E06-sign-in-and-privacy/T03-configure-auth-providers.md) | SU-E03-T01, SU-E04-T04, SU-E04-T07, Owner creates the Google and email provider credentials |
| SU-E06-T04 | PLANNED | P2 | [Publish the privacy policy](epics/E06-sign-in-and-privacy/T04-publish-privacy-policy.md) | SU-E00-T01, Owner approves the policy wording |
| SU-E06-T05 | PLANNED | P2 | [Decide the password sign-in rules](epics/E06-sign-in-and-privacy/T05-decide-password-sign-in.md) | Owner approves the password lifecycle and Beta rollout rules |
| SU-E06-T06 | PLANNED | P2 | [Add password enrollment and sign-in to the API](epics/E06-sign-in-and-privacy/T06-add-password-enrollment-and-sign-in.md) | SU-E04-T04, SU-E06-T05 |
| SU-E06-T07 | PLANNED | P2 | [Add password change and recovery to the API](epics/E06-sign-in-and-privacy/T07-add-password-change-and-recovery.md) | SU-E06-T06 |
| SU-E06-T08 | PLANNED | P2 | [Add password sign-in and recovery to the web app](epics/E06-sign-in-and-privacy/T08-add-password-sign-in-to-web.md) | SU-E06-T01, SU-E06-T07 |
| SU-E06-T09 | PLANNED | P2 | [Qualify the three sign-in methods for the Beta](epics/E06-sign-in-and-privacy/T09-qualify-authentication-for-beta.md) | SU-E06-T02, SU-E06-T03, SU-E06-T04, SU-E06-T08, Owner authorizes the password rollout |
| SU-E07-T01 | PLANNED | P2 | [Define the Organization and Academy rules and tasks](epics/E07-organizations-and-academies/T01-define-rules-and-plan-tasks.md) | — |
| SU-E08-T01 | PLANNED | P2 | [Define the court rules and tasks](epics/E08-courts/T01-define-rules-and-plan-tasks.md) | SU-E07-T01 |
| SU-E09-T01 | PLANNED | P2 | [Define the availability rules and tasks](epics/E09-availability/T01-define-rules-and-plan-tasks.md) | SU-E08-T01 |
| SU-E10-T01 | PLANNED | P2 | [Define the court discovery rules and tasks](epics/E10-court-discovery/T01-define-rules-and-plan-tasks.md) | SU-E09-T01 |
| SU-E11-T01 | PLANNED | P2 | [Define the reservation rules and tasks](epics/E11-reservations/T01-define-rules-and-plan-tasks.md) | SU-E09-T01 |
| SU-E12-T01 | PLANNED | P2 | [Define the manual payment rules and tasks](epics/E12-manual-payments/T01-define-rules-and-plan-tasks.md) | SU-E11-T01 |
| SU-E13-T01 | PLANNED | P2 | [Define the Academy plan rules and tasks](epics/E13-academy-plans/T01-define-rules-and-plan-tasks.md) | SU-E07-T01, SU-E12-T01 |
| SU-E14-T01 | PLANNED | P2 | [Define the open match rules and tasks](epics/E14-open-matches/T01-define-rules-and-plan-tasks.md) | SU-E11-T01 |
| SU-E15-T01 | PLANNED | P2 | [Plan the launch hardening](epics/E15-launch-hardening/T01-plan-launch-hardening.md) | SU-E10-T01, SU-E13-T01, SU-E14-T01 |
| SU-E16-T01 | DONE | — | [Update the frontend libraries](epics/E16-frontend-foundation/T01-update-frontend-libraries.md) | SU-E02-T01, SU-E02-T03 |
| SU-E16-T02 | DONE | — | [Move the frontend to pnpm](epics/E16-frontend-foundation/T02-move-to-pnpm.md) | SU-E16-T01 |
| SU-E16-T03 | DONE | — | [Add the structure and message checks](epics/E16-frontend-foundation/T03-add-structure-and-message-checks.md) | SU-E00-T03, SU-E16-T02 |
| SU-E16-T04 | PLANNED | P1 | [Reorganize the auth feature in layers](epics/E16-frontend-foundation/T04-reorganize-auth-feature.md) | PB-E02-T02, SU-E02-T05, SU-E16-T03 |
| SU-E16-T05 | PLANNED | P1 | [Reorganize the remaining features](epics/E16-frontend-foundation/T05-reorganize-remaining-features.md) | SU-E16-T04 |
