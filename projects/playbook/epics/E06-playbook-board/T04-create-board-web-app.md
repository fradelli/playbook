---
id: PB-E06-T04
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T03]
---

# Create the board web app with sign-in

## Objective

A user can sign in, stay signed in after a reload, and sign out in the board web app.

## Decisions

- 2026-12-28: the owner chose the folders and the lint below, which follow Kaizen, because no stack profile covers React with Vite and a separate API.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Architecture" and "Pages".
- `viewer/src/components/` and `viewer/src/styles.css` — the components to evaluate for reuse.
- `fradelli/nextjs-kaizen-app: docs/architecture/TARGET-ARCHITECTURE.md` — section "Organização dos componentes React", for the folders and the files of a component.
- `fradelli/nextjs-kaizen-app: eslint.config.mjs` — the rules to reuse, without the Next.js ones.
- `docs/engineering/code-semantics.md` — names of files, hooks, and commands.
- `standards/frontend/component-reuse.md` and `standards/frontend/react-hook-form.md`.

## Deliverables

- `board/web/` with the navigation, the sign-in page, and the page that sets a password.
- The folders `src/app/` for routes and composition, `src/components/shared/` for shared blocks, and `src/features/<subject>/` for the blocks of one subject.
- ESLint, the type check, and the build of `board/web/` in CI.
- A client generated from the OpenAPI contract.
- The API serving the built page.

## Subtasks

- [x] Create the app with `@fradelli/ui`, in the folders above.
- [x] Add ESLint, with a rule that lets only one folder import the generated client.
- [x] Describe the folders and the import rules in `board/README.md`.
- [x] Add the sign-in, set-password, and sign-out flows.
- [x] Send a user without a session to the sign-in page, and return to the requested page afterwards.
- [x] Show the navigation that the role allows.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A browser test signs in, reloads, opens a direct link, and signs out.
- Check the pages at 390 px and 1280 px, by keyboard, and in the light and dark themes.

## Acceptance criteria

- [x] A direct link opens the requested page after the sign-in.
- [x] An expired session returns to the sign-in page with a message.
- [x] No page scrolls horizontally at 390 px.
- [x] Every control of the sign-in page works by keyboard.
- [x] CI fails on a lint error, a type error, or an import of the generated client from outside its folder.

## Out of scope

- Work items: PB-E06-T07.

## Result

Merged in PR #200 (`2f6ab87`). `board/README.md` explains how to run the pages, their folders, and their import rules.

- **Checks:** in a clean clone, lint, types, 19 unit tests, build, and 12 browser tests at 1280 px and 390 px passed. The 130 API tests passed on the branch, and the nine CI checks passed on the pull request.
- **Import rule:** planted imports of the generated client failed the lint, which the `Board pages` job runs.
- **Addresses:** the operations moved under `/api`, so the address of a page never meets the address of an operation.
- **Administration:** the page only lists accounts. PB-E06-T13 adds the actions.
- **Light theme:** not checked, because `@fradelli/ui` has only a dark theme. The owner decides whether the design system gets a light one.
- **Review:** no independent review ran. One is recommended before PB-E06-T05 publishes the sign-in.
