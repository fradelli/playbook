---
id: KZ-E13-T02
epic: KZ-E13
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E13-T01]
---

# Show an install hint on mobile

## Objective

Show phone users a small hint in a corner of the screen that adds Kaizen to the home screen, so a tap on the icon opens the app without the browser bar.

## Context

- `src/app/manifest.webmanifest` already has `name`, `start_url: "/"`, `display: "standalone"`, and 192, 512, and maskable 512 icons. Kaizen has no service worker. The Content Security Policy in `next.config.ts` already allows `manifest-src 'self'`.
- Android Chrome fires `beforeinstallprompt` when the site is installable; calling `prompt()` on that event opens the native install dialog. Chrome's current criteria ([web.dev](https://web.dev/articles/install-criteria)) ask for HTTPS, the manifest fields above, and one tap plus 30 seconds on the page; they do not list a service worker. An older Chrome post says the automatic prompt still needed a `fetch` handler, so the point stays unconfirmed until a device check.
- iOS Safari has no install event and no install API. The user adds the site with Share, then "Add to Home Screen"; the page can only explain these steps.
- There is no deployed HTTPS site until KZ-E08-T01, so this task cannot check the install flow on a real phone.

## Expected behavior

- Android Chrome: the card appears when Chrome fires `beforeinstallprompt`. It shows the sun icon, "Baixar o app" / "Get the app", an "Instalar" / "Install" button that opens the native dialog, and a close button.
- iOS Safari: the card appears after the first page load and shows the two steps, Share, then "Adicionar à Tela de Início" / "Add to Home Screen", with the Share icon.
- Other iOS browsers (Chrome, Firefox, Edge, and other in-app browsers) and other mobile browsers that do not fire the event: no card.
- The card never shows on desktop or inside the installed app (`display-mode: standalone` or `navigator.standalone`).
- Closing the card, or refusing the native dialog, hides it for 30 days. Accepting the dialog, or the `appinstalled` event, hides it.
- No card while a workout is active: an active workout draft exists, or the workout execution route is open. Otherwise the card sits above the bottom navigation and the safe area, below open dialogs.

## Decisions

- 2026-12-04, owner: the card stays hidden for 30 days after it is closed, stored in `localStorage`. It also hides after `appinstalled`, and a refusal in the native dialog counts as a close.
- 2026-12-04, owner: other iOS browsers show no card.
- 2026-12-04, owner: the Android card appears when Chrome fires `beforeinstallprompt`; the iOS Safari card appears after the first page load.
- 2026-12-04, owner: no card while a workout is active; otherwise the card sits above the bottom navigation.
- 2026-12-04, owner: no real-device check in this task. The automated gates stay; the deployed-site, Android, and iPhone checks move to KZ-E08-T01.
- 2026-12-04, plan: no service worker in this task. The current Chrome criteria do not ask for one, a no-op `fetch` handler would add a file that KZ-E14-T03 replaces, and without the event the Android card simply does not appear. If the KZ-E08-T01 check shows that Chrome does not fire the event, KZ-E14-T03 brings the service worker.

## Inputs

- `src/app/manifest.webmanifest` — installability fields.
- `src/app/layout.tsx` — `viewport` and `generateMetadata`, where `themeColor` and `appleWebApp` are added.
- `src/components/shared/app-shell/app-shell.tsx` — where the card is mounted.
- `src/features/training/ui/components/active-training-bar/active-training-bar.utils.ts` — `readActiveTrainingDrafts`, which tells whether a workout is active.
- `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.constants.ts` — the event fired when a workout draft changes.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs for the card copy.
- `src/app/apple-icon.png` and `public/icons/maskable-512.png` from KZ-E13-T01 — the icons the home screen shows.

## Deliverables

- An install hint component with its CSS module and tests under `src/components/shared/app-shell/components/`.
- `src/app/manifest.webmanifest` with `id`, `scope`, and `description`.
- `src/app/layout.tsx` with `themeColor` in `viewport` and `appleWebApp` (`capable`, `title`, `statusBarStyle`) in the metadata.
- Copy in `messages/en.json` and `messages/pt-BR.json`.
- A `CHANGELOG.md` entry.

## Subtasks

- [x] Add `id`, `scope`, and `description` to the manifest, and `themeColor` and `appleWebApp` to the layout.
- [x] Build the card: capture and defer `beforeinstallprompt`, detect iOS Safari, and hide it on desktop, in standalone mode, while a workout is active, and after a dismissal or an installation.
- [x] Add the Portuguese and English copy.
- [x] Cover each platform branch, the dismissal, the refusal, the installation, and the active workout with unit tests.
- [x] Record the change in `CHANGELOG.md`.

## Validation

- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm i18n:check`, and `pnpm build` pass, with the other gates of `pnpm run ci` that CI runs.
- Deferred to KZ-E08-T01, not run in this task: Chrome DevTools Application > Manifest on the deployed site, the install flow on an Android phone and on an iPhone, the installed icon opening Kaizen without the browser bar, and the card position at 390 and 320 px.

## Acceptance criteria

- [x] On a phone where Chrome fires `beforeinstallprompt`, the card shows an "Install" button that opens the native dialog, and the card disappears after the user answers.
- [x] iOS Safari shows the card with the Share and "Add to Home Screen" steps; other iOS browsers show no card.
- [x] Desktop browsers, the installed app, and an active workout show no card.
- [x] After the user closes the card, it does not show again for 30 days.

## Out of scope

- Offline pages, caching, push notifications, and the service worker, which are KZ-E14.
- Publishing to the App Store or Google Play.
- Checks on a real device or a deployed site, which are KZ-E08-T01.

## Risks

- Install hints can annoy users: the card shows only once per 30 days and closes with one tap.
- The install flow needs HTTPS, so it stays unverified until the KZ-E08-T01 preview.
- If Chrome needs a service worker to fire the event, Android users see no card until KZ-E14-T03.

## Result

Done on 2026-12-04. Kaizen PR #108 merged into `developer` by the owner as `f2ef474` (head `0c75da7`).

- Delivered: the install hint component with its CSS module and tests under `src/components/shared/app-shell/components/install-hint/`, mounted in `app-shell.tsx`; `id`, `scope`, and `description` in the manifest; `themeColor` and `appleWebApp` in `src/app/layout.tsx`; Portuguese and English copy; a `CHANGELOG.md` entry.
- Gates on `0c75da7`: format, Prisma validate and format, lint, structure, i18n, typecheck, `pnpm test:coverage` (104 files, 707 tests), CI scripts, data, docs, build, and `git diff --check` passed locally. PR CI passed every job, including integration tests and the dependency audit.
- Criteria: each one is proven by `install-hint.test.tsx` with simulated browser signals (the `beforeinstallprompt` accept and refusal, `appinstalled`, iOS Safari, Chrome, Firefox, and Edge on iOS, desktop, both standalone signals, an active draft, the execution route, and the 30-day dismissal). Each test fails when its branch is removed.
- Not run, by owner decision: on 2026-12-04 the owner skipped the device tests and merged the PR as it was. The deployed manifest, the Android and iPhone install flow, the standalone launch, and the layout at 390 and 320 px stay with KZ-E08-T01. Whether Chrome fires `beforeinstallprompt` without a service worker is still unconfirmed; if it does not, KZ-E14-T03 brings the service worker.
