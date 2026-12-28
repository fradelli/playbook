---
id: PB-E05-T11
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T06, PB-E05-T10, PB-E05-T17]
---

# Create the interface building skill

## Objective

Every screen of an application is built through one procedure, from its texts to its review.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

- 2026-12-28, owner: interface skills use only the colors of the design system and never propose a new one.
- 2026-12-28, owner: `change-component` moves to PB-E05-T21, and this task no longer waits for PB-E02-T03, because the frontend standards it needs exist.

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/frontend/component-reuse.md`, `standards/frontend/react-hook-form.md`, and `standards/frontend/react-review.md` — frontend rules.
- `docs/agents/workflows/review-interface.md` — the check that closes the work.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — appearance.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/build-interface.md`, with entry points in `.claude/skills/build-interface/SKILL.md` and `.agents/skills/build-interface/SKILL.md`.
- A frontend section in `docs/agents/workflows/write-tests.md`.

## Subtasks

- [x] `build-interface`: write the screen texts before the code.
- [x] `build-interface`: look for the component in the design system first, and read its types before using it.
- [x] `build-interface`: keep logic out of the markup, and cover loading, empty, error, offline, keyboard, and small screen states.
- [x] `build-interface`: run `review-interface` on the result.
- [x] Split a large screen or migration into slices, with the owner's approval before the first one.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run the skill on one task and record the browser evidence in `Result`.

## Acceptance criteria

- [x] `build-interface` requires a search in the design system before a new component.
- [x] `build-interface` lists the states that each screen covers.
- [x] `build-interface` requires the screen texts before the code and `review-interface` after it.

## Out of scope

- Product rules of one app.

## Result

The skill, its entry points, its route, and the React section of `write-tests` are ready. The trial changed one Kaizen screen in a disposable worktree at `c2d509e`. The change was not proposed to Kaizen: it needs a task there.

**Trial.** On `/programs`, "Novo programa" was disabled and only a screen reader received the reason. The style guide asks for "Em breve" on an action that is not available yet. The search was also cut with a large font.

| Step | Evidence |
| --- | --- |
| Texts first | "Em breve: criar programas." and "Coming soon: creating programs." replaced the hidden text before any code |
| States | Unavailable action and large text changed. The other states kept their code |
| Components | `PlanList`, `Button`, and `InputGroup` reused. No new component or color |
| Tests | The new test failed on its assertion without the change, because the text had the class `sr-only`. With it, the 12 tests of `PlanList` pass |
| `review-interface` | Source check of the changed files: no candidate. Page check at 1280, 390, and 320 px, and at 390 and 320 px with the root font at 200%: no new problem, and the search shows its whole placeholder |
| Keyboard | Visible focus from the first link to the search and on the card menu. Escape closed the deletion notice and returned the focus to the menu button |
| Sibling | The search and the button have the same position and size on the training and the nutrition screens, at 390 and 1280 px |

**Found and not corrected.** The font sizes of the design system are still in `px`, as PB-E05-T17 reports. When the button wraps with a large font, it goes to the left and its reason stays on the right.

**Correction to the skills.** The trial changed the font size before the page finished loading and caused a hydration error. `review-interface` now says when to change it.

**After the trial.** The independent review moved the split into slices to `plan-change`, gave the tests back to the Test stage, and made `implement-change` call the skill. The trial ran before those corrections.

**Follow-up.** The repository maps of Kaizen and Suna do not name `build-interface` in `react-ui`. `implement-change` calls it without them, and each map gains the field in its next change.

**Not checked.** The empty, loading, error, and offline states in the page, the slices of a large change, a form, a screen reader, the light theme, and the full Kaizen gates.
