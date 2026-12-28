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

- [ ] Create the app with `@fradelli/ui`, in the folders above.
- [ ] Add ESLint, with a rule that lets only one folder import the generated client.
- [ ] Describe the folders and the import rules in `board/README.md`.
- [ ] Add the sign-in, set-password, and sign-out flows.
- [ ] Send a user without a session to the sign-in page, and return to the requested page afterwards.
- [ ] Show the navigation that the role allows.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A browser test signs in, reloads, opens a direct link, and signs out.
- Check the pages at 390 px and 1280 px, by keyboard, and in the light and dark themes.

## Acceptance criteria

- [ ] A direct link opens the requested page after the sign-in.
- [ ] An expired session returns to the sign-in page with a message.
- [ ] No page scrolls horizontally at 390 px.
- [ ] Every control of the sign-in page works by keyboard.
- [ ] CI fails on a lint error, a type error, or an import of the generated client from outside its folder.

## Out of scope

- Work items: PB-E06-T07.

## Result

Not started.
