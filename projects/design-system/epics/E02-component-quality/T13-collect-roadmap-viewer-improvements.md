---
id: DS-E02-T13
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: [DS-E02-T20]
---

# Collect design system improvements found by the roadmap viewer

## Objective

Gather in one place the design system improvements that the roadmap viewer reveals, decide each one, and publish the accepted ones in a new npm version of `@fradelli/ui`.

## Context

- The roadmap viewer uses only `@fradelli/ui` components since PB-E03-T08. Where a component lacks something, the viewer records an exception in the component table of its task.
- PB-E03-T15 turned the Blocked status lilac across the viewer. `StatusBadge` in `@fradelli/ui@0.9.0` has no lilac tone, so the viewer paints the neutral tone with the lilac primitive tokens as an exception.
- The maintainer adds items to this task as the viewer finds new gaps.
- First item: a lilac tone in `StatusBadge`, and in `Badge` if it fits the variant set, built from the existing lilac tokens (`--fd-primitive-color-lilac-100` to `-600`) with the same structure as the other tones: subtle background, border, foreground text, and AA contrast.
- Candidates found on 2026-12-03; `Decisions` holds the answer to each one:
  - a rose `StatusBadge` tone for the Cancelled status;
  - an orange or "urgent" `Badge` variant for the P0 priority, which uses `destructive` today;
  - a description or help slot in page and section headers, which the viewer builds today with its own `InfoTip` from `Tooltip` and `Button`.
- Candidate found on 2026-12-08 by PB-E03-T19: a glass surface option on `Tooltip`, popup and arrow. The viewer approved `--fd-color-surface` at 50% with a 4 px blur and the glass border and shadow, solid for reduced transparency. The current glass token, 80% with 12 px, looks solid over a card of the same surface color.

## Decisions

- 2026-12-03, maintainer: create this task from PB-E03-T15, with the lilac `StatusBadge` tone as its first item.
- 2026-12-03, maintainer: the candidates are not decided; each one needs a maintainer decision before it is built.
- 2026-12-22, owner: accepted, for one minor pull request after DS-E02-T20:
  - a `lilac` tone in `StatusBadge` and a `lilac` variant in `Badge`, from the `color.category.lilac` tokens, in the same structure as the other tones;
  - a `surface` option on `Tooltip`, `solid` (default, unchanged) or `glass`, with the look approved in PB-E03-T19 for popup and arrow, solid when less transparency is asked for;
  - a help button component, the viewer's `InfoTip`: an accessible name required as a prop, the text linked by `aria-describedby`, wrapping text, and the glass surface;
  - a document typography component, the viewer's `.prose-roadmap`: scoped styles and design system tokens only, without Markdown parsing or a new dependency.
- 2026-12-22, owner: this approval is the recorded justification for admitting a component with one consumer.
- Open, not decided: the rose `StatusBadge` tone for Cancelled, and the "urgent" `Badge` variant for P0.

## Inputs

- `src/components/status-badge/index.tsx` and `src/components/badge/index.tsx` — current tones and variants.
- `tokens/primitives.json`, `tokens/semantic.dark.json`, and `src/styles/tokens.generated.css` — the lilac primitives and the `status-*` semantic tokens.
- `src/tokens/contrast.test.ts` — the contrast checks.
- `src/stories/components/status-badge` and `src/stories/components/badge` — the stories.
- `docs/governance/component-consistency-validation.md` and `docs/governance/versioning-and-releases.md` — the rules for a new tone and for the release.
- `fradelli/playbook: projects/playbook/epics/E03-roadmap-viewer/T15-align-viewer-visual-details.md` — the component table with the lilac exception.
- `fradelli/playbook: viewer/src/components/pieces.tsx` — `STATUS_BADGE_CLASS`, `GLASS_TOOLTIP`, and `InfoTip`, which the viewer builds today.
- `fradelli/playbook: viewer/src/styles.css` — "Prose of documents".
- `docs/governance/component-admission.md` — the admission checklist.
- `src/components/tooltip/index.tsx` — the current `Tooltip`.

## Deliverables

- The lilac tone in `StatusBadge`, and in `Badge` when it fits, with a story and a test.
- The `Tooltip` surface option, the help button, and the document typography component in `src/`, each with a story and a test. The two new components have a public export.
- The decision on each candidate recorded in `Decisions`.
- A minor Changeset and a published npm version.

## Subtasks

- [x] Add the lilac tone to `StatusBadge`, and to `Badge` when it fits.
- [x] Add the `Tooltip` surface option.
- [x] Add the help button component.
- [x] Add the document typography component.
- [ ] Record the maintainer decision on the two open candidates.
- [x] Publish the new version and record it in `Result`, so PB-E03-T16 can adopt it.

## Validation

- `npm run ci` passes, including `pack:check`.
- The lilac tone reaches AA contrast in the dark theme, checked in `src/tokens/contrast.test.ts`.
- The stories at 390 and 320 px have no horizontal page scroll.

## Acceptance criteria

- [x] `StatusBadge` has a lilac tone built only from design system tokens, in the same structure as the other tones.
- [x] `Tooltip` has a `solid` or `glass` surface, and glass turns solid under both reduced transparency settings.
- [x] The help button and the document typography component have public exports, stories, and tests.
- [ ] Every candidate has a recorded decision, and every accepted one is published.
- [x] A published `@fradelli/ui` version contains the lilac tone.

## Out of scope

- Changing the roadmap viewer, which belongs to PB-E03-T16.
- The page header, the project filter, and the map drawing, which stay in the viewer.

## Result

Partly delivered on 2026-12-22: [design system PR #44](https://github.com/fradelli/design-system/pull/44), merged into `main` as `da7ece1`. Published in `0.10.0` on 2026-12-24.

- `Badge` variant and `StatusBadge` tone `lilac`, from the `color.category.lilac` tokens.
- `TooltipContent` prop `surface`, `solid` (default) or `glass`. Chromium computed 50% and a 4 px blur for glass, and an opaque background without blur under both reduced transparency settings.
- `InfoButton` in `@fradelli/ui/info-button` (the viewer's `InfoTip`). It also opens on press, so the text is reachable by touch.
- `Prose` in `@fradelli/ui/prose` (the viewer's `.prose-roadmap` and `.prose-inline`).
- 59 unit tests and 11 stories passed locally; no horizontal scroll at 390 and 320 px. `npm run ci` passed on the pull request and on `main`.
- 2026-12-22, review before the release: [design system PR #45](https://github.com/fradelli/design-system/pull/45), merged as `21d1db9`, corrects the first block of `Prose`, the spacing of Accordion and `FieldError` inside it, the migration text of the neutral primary, and the lockfile version. `InfoButton` stays `solid` by default; the viewer passes `surface="glass"`.
- Open: the maintainer decision on the rose Cancelled tone and the urgent P0 variant.
