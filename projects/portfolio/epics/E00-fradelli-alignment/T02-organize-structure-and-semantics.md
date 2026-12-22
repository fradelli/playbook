---
id: PF-E00-T02
epic: PF-E00
project: portfolio
repository: developerlucaslima/dev-lucas-lima-web
depends_on: []
---

# Organize the portfolio structure and page semantics

## Objective

The portfolio has one-way imports, a semantic page structure, a contact flow that reports field errors, and a document that describes the current architecture, before the owner updates the professional content.

## Context

- A read-only audit on 2026-12-21 compared the site with the React review standard and its own architecture plan.
- The feature folders, content data, and email port are already separated; this task fixes the gaps, without a rewrite.
- The work starts from portfolio PR #28 (PF-E00-T01), which changes the same components. PR #28 merges first.

## Decisions

- 2026-12-21, owner: create this task and implement it in the fast track.
- 2026-12-15, owner: keep the starry background, the moon and rocket scene, and the content animations.
- 2026-12-21, agent: keep the three unused profile images in `public/` until the owner decides, because the owner may use them in the content update.

## Inputs

- `src/app/page.tsx` and `src/app/actions/` — page composition and the two Server Actions.
- `src/features/contact/` — contact form, result contract, and email sender.
- `src/features/portfolio/ui/components/` — section headings, skills field, hero, and star field.
- `src/i18n/` — messages and the language selector.
- `scripts/check-structure.mjs` — the import boundaries that CI checks.
- `docs/PLANO-ARQUITETURA-E-QUALIDADE.md` — sections 3 and 7.
- `fradelli/playbook: standards/frontend/react-review.md` — the review checklist.
- `fradelli/nextjs-kaizen-app: src/components/shared/section-header/` — the reference for the section heading.

## Deliverables

- Server Actions in `src/features/contact/actions/` and `src/i18n/actions/`, and a structure check that rejects imports of `src/app` from other folders.
- Contact email with the visitor's address as reply-to, and server field errors shown on the fields in the active language.
- `src/components/shared/section-header/`, used by every section with a heading.
- Page with `header`, `main`, `footer`, and a skip link; every section with an accessible name; one control for the skills layout.
- `docs/ARCHITECTURE.md`, linked from `CLAUDE.md`.

## Subtasks

- [ ] Move the Server Actions and extend `scripts/check-structure.mjs` with a test.
- [ ] Set the reply-to address, map server field errors, and type the contact copy without a cast.
- [ ] Create `SectionHeader` and replace the six repeated headings.
- [ ] Rebuild the page landmarks, the hero tagline, and the skills control.
- [ ] Keep the stars when only the viewport height changes.
- [ ] Remove the unused hook, duration helpers, and `revalidate`; import GSAP only from `src/lib/animation/gsap-client.ts`.
- [ ] Write `docs/ARCHITECTURE.md` and mark the old plan as history.

## Validation

- `rg -n "@/app/" src --glob '!src/app/**'` and `rg -n "as unknown as" src` find nothing.
- `rg -n "from 'gsap'" src` finds only `src/lib/animation/gsap-client.ts`.
- `npm run ci` passes.
- In Chromium, PT and EN at 320, 390, 768, and 1440 px show no horizontal scroll; axe reports no violation; the skills control works with the keyboard and with a click on a badge.

## Acceptance criteria

- [ ] CI fails when a file outside `src/app` imports from `src/app`.
- [ ] A reply to a contact email goes to the visitor's address.
- [ ] A field error returned by the server shows on its field in the active language.
- [ ] The page has one `header`, one `main`, one `footer`, a skip link, and an accessible name on every section.
- [ ] The keyboard reaches the skills layout through one control instead of ten.
- [ ] The stars keep their positions when only the viewport height changes.
- [ ] The starry background, the moon and rocket scene, the profile picture, and the content animations still show.

## Out of scope

- New professional content, which is PF-E01-T01.
- Search metadata and one URL per language, which wait for an owner decision.
- A request limit for the contact form. It needs shared storage or a Vercel firewall rule, and the owner controls both.

## Result

Not started.
