---
id: PF-E02-T01
epic: PF-E02
project: portfolio
repository: developerlucaslima/dev-lucas-lima-web
depends_on: []
---

# Give each language its URL and limit contact requests

## Objective

Each language of the portfolio has its own indexable URL, and one visitor cannot send many contact messages in a short time.

## Context

- Before this task, a cookie chose the language, so both languages shared `/` and search engines saw only English.
- PF-E00-T02 is delivered in portfolio PR #29. It left the URLs, the request limit, and three unused profile images to the owner.

## Decisions

- 2026-12-22, owner: create one URL per language, limit the contact form, and remove the unused images.
- 2026-12-22, agent: use `/en` and `/pt`, and redirect `/` to the visitor's language, so that existing links still work.
- 2026-12-22, agent: accept 3 messages in 10 minutes for each network address, counted in memory. It needs no new service. A Vercel firewall rule stays available to the owner for a count shared by every server instance.

## Inputs

- `src/app/` — page and layout.
- `src/i18n/` — languages, messages, and the language selector.
- `src/features/contact/` — Server Action, result contract, and form.
- `docs/ARCHITECTURE.md` — current structure.

## Deliverables

- `/en` and `/pt` with canonical and `hreflang` links, `sitemap.xml`, and `robots.txt`.
- Language selector made of links.
- Request limit with its own message in PT and EN.
- `public/` without `me.jpg`, `me.png`, and `lucas-lima-astronaut-anime.png`.

## Subtasks

- [x] Add the language routes, the redirect from `/`, and the search metadata.
- [x] Replace the language buttons with links and remove the Server Action.
- [x] Add the request limit with tests and its message on the form.
- [x] Remove the three images.
- [x] Update `docs/ARCHITECTURE.md` and `CHANGELOG.md`.

## Validation

- `npm run ci` passes.
- On the production build: `/` redirects by cookie and by browser language; `/en` and `/pt` have the right `lang`, canonical, and `hreflang`; an unknown path returns 404.
- The fourth message in 10 minutes shows the limit message and is not sent.

## Acceptance criteria

- [x] `/en` and `/pt` open directly in their languages, and `/` still works.
- [x] Each page names its canonical URL and the other language.
- [x] The language selector changes the URL and works with the keyboard.
- [x] The fourth message in 10 minutes from one address is rejected with a message in the active language.
- [x] The three unused images are gone, and the profile picture still shows.

## Out of scope

- A shared count or a CAPTCHA.
- A social preview image and new professional content.

## Result

Merged into `developer` through portfolio PR #31 (`a7c43a4`) on 2026-12-22.

- CI passed: format, lint, types, structure (133 files), 22 tests, and build.
- Chromium on a production build: `/` redirects by cookie and by browser language, `/en` and `/pt` have the right `lang`, canonical, and `hreflang`, and an unknown path returns 404. The selector works with the keyboard and keeps the scroll position.
- The fourth message in 10 minutes shows the limit message in Portuguese. The local server has no email key, so no message was sent.
- The three images are gone, and the profile picture shows.

Open points:

- Portfolio PR #32 (`ecc06a1`) published it on 2026-12-22. `/`, `/en`, `/pt`, `sitemap.xml`, and `robots.txt` answer in production. No contact message was sent there, so delivery and the limit are not proven on Vercel.
- The count is in memory for each server instance. A Vercel firewall rule would share it.
- Changing the language clears unsent text in the contact form.
