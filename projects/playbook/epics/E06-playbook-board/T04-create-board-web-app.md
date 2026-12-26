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

## Inputs

- `docs/decisions/playbook-board.md` — sections "Architecture" and "Pages".
- `viewer/src/components/` and `viewer/src/styles.css` — the components to evaluate for reuse.
- `standards/frontend/component-reuse.md` and `standards/frontend/react-hook-form.md`.

## Deliverables

- `board/web/` with the navigation, the sign-in page, and the page that sets a password.
- A client generated from the OpenAPI contract.
- The API serving the built page.

## Subtasks

- [ ] Create the app with `@fradelli/ui`.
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

## Out of scope

- Work items: PB-E06-T07.

## Result

Not started.
