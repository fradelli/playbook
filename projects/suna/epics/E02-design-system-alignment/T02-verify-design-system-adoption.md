---
id: SU-E02-T02
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E02-T01]
---

# Verify the design system adoption outside Chromium

## Objective

The Suna screens that use `@fradelli/ui` have recorded results in Safari on iOS, in Firefox, with a screen reader, and for performance.

## Context

- The adoption of `@fradelli/ui@0.5.0` reached production on 2026-10-26. It was tested only in Chromium, at 320, 390, 768, 1024, and 1440 px and at 200% zoom.
- The adoption report listed these checks as open. SU-E00-T07 removes that report, so this task keeps them.
- Its fourth open check, package authentication in Vercel builds, is proven: the preview and production deployments of 2026-10-26 installed the package inside `vercel build`.

## Decisions

- 2026-12-22, owner: remove the adoption plan and report, and keep the open checks in a task.

## Inputs

- `docs/frontend/sandicts-mvp-visual-system.md` — surfaces, states, and accessibility rules.
- `e2e/visual-system.spec.ts` — routes and widths that Chromium already covers.
- `e2e/app-shell.spec.ts` — navigation and focus behavior.

## Deliverables

- A results table in the pull request, with route, environment, version, and result.
- `docs/frontend/sandicts-mvp-visual-system.md` with the verified environments, the date, and the performance baseline.

## Subtasks

- [ ] Test sign-in, the player shell, and onboarding in Safari on iOS and in Firefox: dialog, blur, focus, and virtual keyboard.
- [ ] Test the same screens with a screen reader: names, headings, errors, and announcements.
- [ ] Test reflow at 400% zoom.
- [ ] Measure LCP, INP, and CPU use on a production build and record the conditions.
- [ ] Fix each small failure, or propose a task for it.

## Validation

- The results table covers each screen in each environment.
- The lint, type, test, and build commands of `package.json` pass when code changes.

## Acceptance criteria

- [ ] Safari on iOS, Firefox, and one screen reader have a result for each listed screen.
- [ ] LCP, INP, and CPU use have a recorded baseline.
- [ ] Each failure has a fix or a task.

## Out of scope

- Upgrading `@fradelli/ui`.

## Result

Not started.
