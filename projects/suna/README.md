# Suna roadmap

Canonical status of every `SU-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md).

Approved product behavior: [Suna business rules](business-rules/README.md).

Migration pending: [PB-E01-T03](../playbook/epics/E01-project-migration/T03-create-suna-roadmap.md).

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| SU-E00 | READY | [Repository governance](epics/E00-repository-governance/README.md) | Both Suna repositories take tasks from the playbook and accept Claude and Codex branches in CI |
| SU-E01 | READY | [Progressive web app](epics/E01-progressive-web-app/README.md) | Suna installs, works offline as its offline map allows, and notifies players through push |
| SU-E02 | READY | [Design system alignment](epics/E02-design-system-alignment/README.md) | The Suna frontend follows the icon rule of the design system |
| SU-E03 | READY | [Domain and hosting](epics/E03-domain-and-hosting/README.md) | Suna answers at its own domain, with TLS, on Vercel |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| SU-E00-T01 | READY | P1 | [Connect the Suna frontend to the playbook](epics/E00-repository-governance/T01-connect-frontend-to-playbook.md) | PB-E02-T08 |
| SU-E00-T02 | READY | P1 | [Connect the Suna API to the playbook](epics/E00-repository-governance/T02-connect-api-to-playbook.md) | PB-E02-T08 |
| SU-E00-T03 | PLANNED | P1 | [Add the pre-commit code gate](epics/E00-repository-governance/T03-add-pre-commit-gate.md) | SU-E00-T01 |
| SU-E00-T04 | PLANNED | P2 | [Add the repository map and the delivery entry points](epics/E00-repository-governance/T04-add-repository-map-and-delivery-entry-points.md) | PB-E05-T10, SU-E00-T01 |
| SU-E00-T05 | PLANNED | P1 | [Link the Suna API to the playbook business rules](epics/E00-repository-governance/T05-link-api-to-business-rules.md) | PB-E00-T03, SU-E00-T02 |
| SU-E00-T06 | PLANNED | P1 | [Link the Suna frontend to the playbook business rules](epics/E00-repository-governance/T06-link-frontend-to-business-rules.md) | PB-E00-T03, SU-E00-T01 |
| SU-E01-T01 | READY | P0 | [Map every Suna area for offline use](epics/E01-progressive-web-app/T01-map-offline-areas.md) | — |
| SU-E01-T02 | PLANNED | P0 | [Plan the Suna offline work from the map](epics/E01-progressive-web-app/T02-plan-offline-work.md) | SU-E01-T01 |
| SU-E01-T03 | READY | P0 | [Make Suna installable](epics/E01-progressive-web-app/T03-make-suna-installable.md) | — |
| SU-E01-T04 | PLANNED | P0 | [Add the service worker and the offline app shell](epics/E01-progressive-web-app/T04-add-service-worker.md) | SU-E01-T01, SU-E01-T03, PB-E02-T06 |
| SU-E01-T05 | PLANNED | P0 | [Store push subscriptions and send notifications](epics/E01-progressive-web-app/T05-store-push-subscriptions.md) | SU-E01-T01 |
| SU-E01-T06 | PLANNED | P0 | [Subscribe to push notifications](epics/E01-progressive-web-app/T06-subscribe-to-push.md) | SU-E01-T04, SU-E01-T05 |
| SU-E02-T01 | READY | P3 | [Replace the Phosphor icons with Lucide](epics/E02-design-system-alignment/T01-replace-phosphor-with-lucide.md) | — |
| SU-E03-T01 | READY | P1 | [Connect the Suna domain to Vercel](epics/E03-domain-and-hosting/T01-connect-suna-domain.md) | Owner buys the Suna domain |
