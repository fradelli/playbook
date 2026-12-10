---
id: PB-E03-T06
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T01]
---

# Reload the roadmap viewer on code changes and open it to the local network

## Objective

An open roadmap viewer, on this computer or on another one in the local network, shows every change without a manual page reload or server restart.

## Context

- `viewer/server.mjs` watches `projects/`, `standards/`, `templates/`, `README.md`, and `CLAUDE.md`. Changes there redraw open pages.
- On 2026-11-28, changes to `viewer/app.js`, `viewer/styles.css`, and `scripts/build-roadmap-view.mjs` sent no event to open pages.
- Node.js keeps the imported `viewer/server.mjs` and `scripts/` modules in memory until the process restarts.
- The header can show the previous commit: Git history is not watched, and the data is cached until a watched file changes.
- The server listens on `127.0.0.1` only, so another computer cannot open the page.

## Decisions

- 2026-11-28, maintainer: create this task with priority `P1`.
- 2026-11-28, maintainer: access from the local network belongs to this task.

## Inputs

- `viewer/server.mjs` — `watched`, `changed`, `data`, the `/events` route, the `--port` argument, and `listen`.
- `viewer/app.js` — the section "Live data".
- `scripts/build-roadmap-view.mjs` — the imports and how `commit` is read.
- `package.json` — the `roadmap:view` script.
- `README.md` — section "Roadmap viewer".

## Deliverables

- `package.json` and `viewer/server.mjs` with the server restart, the watch on `viewer/`, the watch on the Git commit, and the `--host` option.
- `viewer/app.js` with the page reload.
- `README.md` describing what updates on its own and how to open the viewer from another computer, with the Windows firewall rule.

## Subtasks

- [x] Restart the server when `viewer/server.mjs` or a `scripts/` module it imports changes, for example with `node --watch`.
- [x] Send a `reload` event when a file served from `viewer/` changes, and reload the page when it arrives.
- [x] Reload open pages when they reconnect to a restarted server.
- [x] Rebuild the data when the checked-out commit changes, including in a Git worktree, where `.git` is a file.
- [x] Add `--host <address>`, with `127.0.0.1` as the default, and print the address to open.
- [x] Update `README.md`.

## Validation

- `npm test` and `npm run roadmap:check` pass, and the viewer starts with no installed packages.
- `npm run roadmap:view` with a page open: edit `viewer/styles.css`, `viewer/app.js`, and `scripts/build-roadmap-view.mjs` in turn; each change shows without a manual reload or restart.
- With the page open, create a commit that changes no watched file; the header shows its hash.
- `npm run roadmap:view -- --port 4180` listens on 4180, before and after a restart.
- Repeat the steps above in a Git worktree.
- `npm run roadmap:view` with no option: a second computer in the same network cannot connect.
- `npm run roadmap:view -- --host <LAN address>`: the second computer opens the page, and an edit under `projects/` shows there without a manual reload.

## Acceptance criteria

- [x] A change to a file served from `viewer/` reloads open pages.
- [x] A change to `viewer/server.mjs` or an imported `scripts/` module restarts the server on the same host and port and reloads open pages.
- [x] The header shows the current commit after a commit or a pull, in the main checkout and in a worktree.
- [x] A change under `projects/` still redraws open pages without a full page reload.
- [x] With `--host <LAN address>` a second computer opens the viewer and receives live updates; without it the server accepts only `127.0.0.1`.

## Out of scope

- Pulling from GitHub, and reading other worktrees or branches.
- Reusing or stopping a server that already runs on another port.
- Access from outside the local network, login, and HTTPS.

## Risks

- PB-E03-T05 also changes `viewer/app.js`. Do not run both tasks at the same time.
- With `--host`, every device in the network can read the page, including uncommitted text. The option stays off by default, and the firewall rule in `README.md` covers only private networks and the local subnet.

## Result

- Delivered by [PR #52](https://github.com/fradelli/playbook/pull/52) (`98d513f`) and [PR #54](https://github.com/fradelli/playbook/pull/54) (`55d51df`), both confirmed merged and contained in main. Closed on 2026-12-08 after the maintainer confirmed the remaining second-device check. The earlier local checks and default loopback evidence are recorded below.

- `viewer/start.mjs` starts the server and restarts it, on the port of its first start, when `viewer/server.mjs` or a `scripts/` module changes. It waits for the next change when the code has an error.
- `viewer/server.mjs` sends `change`, `reload`, and `hello` events, watches the Git log of HEAD, and has `--host`. `viewer/live.js` reloads the page even when `app.js` has an error.
- `scripts/viewer-server.test.mjs` runs the real viewer in a temporary repository and in its worktree: redraw, reload, restart, recovery from an error, commit, pull, fixed port, and wrong options. `npm test` passes three times in a row (83 tests).
- Built-in browser: a roadmap edit and a commit updated the page without a reload; edits to `styles.css`, `app.js`, and `build-roadmap-view.mjs` showed without a manual step.
- One computer: without `--host` its four LAN addresses were refused; with `--host` the LAN address answered `200` and `127.0.0.1` was refused. Killing `start.mjs` left no process.
- Fix: on Windows, reading a file with an old access time restarted the server, reloaded, or redrew the page. `viewer/watch-changes.mjs` now compares modification time and size, with a test that failed before it.
- Ctrl+C sent to the terminal tab of the app returned it to the prompt, and the port was free for the next start.
- 2026-12-08, maintainer-attested validation: the viewer was opened on a second computer and received live updates over the local network. This confirms the remaining second-device acceptance criterion; the agent did not independently operate that device.
- A change to `viewer/start.mjs`, `viewer/watch-changes.mjs`, or `package.json` still needs a manual restart.
