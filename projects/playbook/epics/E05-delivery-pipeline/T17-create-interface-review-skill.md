---
id: PB-E05-T17
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Create the interface review skill

## Objective

Agents find the visual, text, and accessibility problems of an existing screen with the same procedure and evidence.

## Decisions

- 2026-12-28, owner: plan and implement now, and start with this skill.
- 2026-12-28, owner: interface skills use only the colors of the design system and never propose a new one.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `standards/frontend/component-reuse.md` — search order and review findings.
- `standards/frontend/react-review.md` — HTML and accessibility.
- `standards/general/pull-request-review.md` — severities.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — appearance and component patterns.

## Deliverables

- `docs/agents/workflows/review-interface.md`, with entry points in `.claude/skills/review-interface/SKILL.md` and `.agents/skills/review-interface/SKILL.md`.
- The `available` row of `review-interface` in `docs/agents/delivery-pipeline.md`.
- `scripts/interface-check.mjs` and `scripts/interface-check.test.mjs` — source check, text inventory, and page check.

## Subtasks

- [x] Write the source check for colors, sizes, names, keyboard, focus, zoom, and motion.
- [x] Write the page check for contrast, overflow, cut text, target size, and names. Trying it on Kaizen added text that ignores the font size of the person.
- [x] Write the workflow, its entry points, and its route in Fradelli.
- [x] Run the skill on one Kaizen screen and record the report in `Result`.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Plant one error for each rule of the source check. The check reports each one, and the corrected fixture has no finding.
- Plant one error for each result of the page check in a page, and open it in a Chromium browser. `npm test` does this when it finds a browser, and reports the test as skipped when it does not.

## Acceptance criteria

- [x] `npm test` has one failing fixture and one clean fixture for each rule of the source check.
- [x] The workflow runs the commands before any judgment and requires a path, a line, and evidence for each finding.
- [x] The workflow covers large text at 390 and 320 px, keyboard, contrast, and screen texts.
- [x] `Result` holds the report of one Kaizen screen.

## Out of scope

- Correcting the findings.
- The review lens of pull requests, which PB-E05-T18 owns.

## Result

The skill, its commands, and their tests are ready. The trial reviewed one Kaizen screen and changed no Kaizen file.

**Scope.** `fradelli/nextjs-kaizen-app` at `c2d509e`, route `/programs`, with three fictitious programs in a disposable database. Chromium, dark theme, Portuguese. Page runs at 1280, 390, and 320 px, and at 390 and 320 px with the root font at 200%. The source check read 43 files.

**Findings.**

| Severity | Place | Problem and evidence | Action |
| --- | --- | --- | --- |
| `major` | `@fradelli/ui` 0.10.0, `dist/styles.css:128-133`; every program card | The font sizes are in `px`. With the root font at 200%, icons and spaces grow, and the texts keep their size: "Mobilidade" stays 20 px high. A person who chooses a larger font in the browser gets no larger text | Express the font size tokens in `rem`, in the design system |
| `major` | `src/components/shared/plan-list/plan-list.tsx:100-107` | "Novo programa" is disabled, and only a screen reader receives the reason, in a `sr-only` text | Show the reason, or remove the button until it works |
| `major` | `src/components/shared/app-shell/app-shell.tsx:27` | `text-[26px]` is outside the type scale, and the style guide forbids it | Use a size of the scale |
| `minor` | `/programs`, 320 px with the root font at 200% | The search placeholder is cut: "Busc" | Let the search and the button wrap into two lines |

**Discarded.** The focus ring of the card title seemed absent: it is on the `::after` that covers the card. The same `::after` made the title look like a small target, so the page check now measures it. The colors of the generated Suna brand file came from a trial on that repository, so the check now skips generated files.

**Passed.** Sideways scroll, contrast, target size, and control names in the five runs. With the keyboard, each action was reached with visible focus, and Escape closed the deletion dialog and returned the focus to its menu button.

**After the trial.** The independent review found code that the commands skipped, and the commands were corrected. The new source check has one more candidate for this screen, still to judge: `src/components/shared/editable-text/editable-text.styles.ts:6` removes the focus outline of the name field. The page runs above used the page check before the correction, so scroll inside inner areas and text cut by a parent element were not measured on this screen.

**Not checked.** Large text of the fixed-size texts, a screen reader, the light theme, the empty, loading, error, and offline states in the page, and dialogs other than deletion.
