---
id: SU-E01-T04
epic: SU-E01
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E01-T01, SU-E01-T03, PB-E02-T06]
---

# Add the service worker and the offline app shell

## Objective

Make installed Suna open without a connection and move users to a new version without a stale cache.

## Inputs

- `docs/frontend/sandicts-offline-map.md` — which pages and data the shell caches.
- `fradelli/playbook: standards/general/progressive-web-apps.md` — the shared rules for service workers and caches.
- `next.config.ts` — where the service worker build is registered.
- `src/app/layout.tsx` and `src/app/providers.tsx` — where the offline and update notices are mounted.
- `src/i18n/messages/pt-BR.json` — message catalog.

## Expected behavior

- Opened offline, installed Suna shows the app shell and the pages the map marks as offline.
- A page the map marks as `online-only` shows an offline notice instead of a browser error.
- When a new version is deployed, a notice offers to reload; reloading activates the new service worker.

## Deliverables

- A service worker that precaches the app shell and serves an offline page.
- An offline notice and an update notice.

## Subtasks

- [ ] Use the service worker tool the shared standard names.
- [ ] Precache the shell and the static assets, and add the offline fallback page.
- [ ] Never cache authenticated API responses unless the map marks them `read offline`; clear them on sign-out.
- [ ] Show the update notice when a waiting service worker exists.

## Validation

- Chrome DevTools, Application > Service workers, on the preview site: the worker is activated and has no errors.
- In airplane mode, installed Suna opens on an Android phone and an iPhone.
- After sign-out, Application > Cache storage holds no authenticated response.
- The repository lint, type check, and test commands pass.

## Acceptance criteria

- [ ] Installed Suna opens in airplane mode on Android and iOS.
- [ ] An `online-only` page opened offline shows the offline notice.
- [ ] A new deploy shows the update notice, and a reload runs the new version.
- [ ] No authenticated response stays in the cache after sign-out.

## Rollback

Ship a service worker that unregisters itself and deletes every cache, then remove it in the next release.

## Result

Not started.
