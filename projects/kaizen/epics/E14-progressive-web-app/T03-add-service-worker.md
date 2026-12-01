---
id: KZ-E14-T03
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T01, KZ-E13-T02]
---

# Add the service worker and the offline app shell

## Objective

Make installed Kaizen open without a connection and move users to a new version without a stale cache.

## Context

- KZ-E13-T02 may add a minimal service worker with no cache; this task replaces it.
- Proposal to confirm when the task starts: use Serwist (`@serwist/next`), the maintained successor of `next-pwa`, which works with the App Router.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — which pages the shell caches: rows `src/app/page.tsx`, `src/app/@workout/page.tsx`, `src/app/nutrition/page.tsx`, and `src/app/foundations/page.tsx`.
- `src/app/manifest.webmanifest` and `src/app/layout.tsx` — manifest and metadata from KZ-E13.
- `next.config.ts` — where the service worker build is registered.
- `src/components/shared/app-shell/app-shell.tsx` — where the offline and update notices are mounted.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- Opened offline, installed Kaizen starts at `/` and shows the `/workout` shell; `/nutrition` shows its shell. The data of each area comes with KZ-E14-T06 and KZ-E14-T07.
- A page the map marks as `online-only` shows an offline notice instead of a browser error.
- When a new version is deployed, a notice offers to reload; reloading activates the new service worker.

## Deliverables

- A service worker that precaches the app shell and serves an offline page.
- An offline notice and an update notice, in Portuguese and English.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm the service worker tool with the owner and record it in `Decisions`.
- [ ] Precache the shell and the static assets, and add the offline fallback page.
- [ ] Cache only the app shell and the static assets, with a version in the cache name. User data goes to the device store of KZ-E14-T06, as the map decides.
- [ ] Show the update notice when a waiting service worker exists.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Chrome DevTools, Application > Service workers, on the deployed site: the worker is activated and has no errors.
- Lighthouse on the deployed site reports the app as installable.
- In airplane mode, installed Kaizen opens on an Android phone and an iPhone.
- After a second deploy, the update notice appears and a reload shows the new version.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] Installed Kaizen opens in airplane mode on Android and iOS.
- [ ] An `online-only` page opened offline shows the offline notice.
- [ ] A new deploy shows the update notice, and a reload runs the new version.
- [ ] No cached response survives a cache version change.

## Out of scope

- Offline writes and per-area offline reads beyond the shell; the tasks from KZ-E14-T02 add them.

## Rollback

Ship a service worker that unregisters itself and deletes every cache, then remove it in the next release.

## Result

Not started.
