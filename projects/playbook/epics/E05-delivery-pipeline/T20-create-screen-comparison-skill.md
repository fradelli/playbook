---
id: PB-E05-T20
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T17]
---

# Create the screen comparison skill

## Objective

The owner approves screen images once and later sees only the screens that changed.

## Decisions

- 2026-12-28, owner: only an image the owner approved becomes a reference.
- 2026-12-28, owner: images hold only fictitious data, because the repositories are public.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `fradelli/nextjs-kaizen-app: playwright.schedule.config.ts` — browser test setup.
- `fradelli/nextjs-suna-app: playwright.config.ts` — browser test setup.

## Deliverables

- `docs/agents/workflows/compare-screens.md`, with entry points in `.claude/skills/compare-screens/SKILL.md` and `.agents/skills/compare-screens/SKILL.md`.
- The `available` row of `compare-screens` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Choose the screens and states to capture from the acceptance criteria.
- [ ] Capture with the Playwright of the application, with a fixed locale, time zone, clock, and reduced motion.
- [ ] Show new and changed images to the owner and record each decision.
- [ ] Define how images from different operating systems are handled.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Capture one Kaizen screen, change one element, and confirm that only that screen is shown.

## Acceptance criteria

- [ ] No image becomes a reference without a recorded approval of the owner.
- [ ] An image difference does not fail the functional tests.
- [ ] The workflow refuses an environment with real user data.

## Out of scope

- A hosted visual testing service.

## Result

Not started.
