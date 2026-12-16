---
id: PF-E01-T01
epic: PF-E01
project: portfolio
repository: developerlucaslima/dev-lucas-lima-web
depends_on: [PF-E00-T01]
---

# Update the current project from Porto GO to Azul

## Objective

The WeFit experience and the about text of the portfolio describe the owner's work on the Azul project instead of Porto GO, in PT and EN.

## Context

- The owner works at WeFit on the Azul project and no longer on Porto GO (owner, 2026-12-16).
- `Portfolio.journey.experiences.wefit` names Porto GO in its summary and its first contribution, in both message files.
- `Portfolio.about.paragraphs.currentWork` describes the current stack as frontend, backend services, and reactive APIs.
- The design system project summary still says the package has glass surfaces; since `0.7.0` it follows the Mira recipes.
- PF-E00-T01 changes the same message files, so this task starts after it merges.

## Decisions

- 2026-12-16, owner: plan the update of the portfolio to the Azul project; do not implement it yet.

## Inputs

- `src/i18n/messages/pt-BR.json` and `src/i18n/messages/en-US.json` — `Portfolio.about.paragraphs.currentWork`, `Portfolio.journey.experiences.wefit`, and `Portfolio.products` entry `design-system`.
- `src/features/portfolio/content/professional-experiences.data.ts` — the `wefit` entry.
- `src/features/portfolio/content/portfolio-profile.data.ts` — `hardSkills`, if the Azul stack adds a skill.
- `scripts/professional-content.test.mjs` — the content checks the change must keep passing.
- `docs/PLANO-CONTEUDO-PROFISSIONAL.md` — the approved rules for professional copy.

## Deliverables

- Both message files with the WeFit summary and contributions on the Azul project, and no current-tense mention of Porto GO.
- Both message files with the design system summary describing the Mira recipes instead of glass surfaces.
- `src/features/portfolio/content/portfolio-profile.data.ts` and a local brand logo, only if the owner adds a skill.
- `CHANGELOG.md` updated.

## Subtasks

- [ ] Get from the owner, with a proposal for each: the role title, the public project name, the three contributions, whether Porto GO stays as a past contribution, and whether a skill such as C# or .NET joins the list.
- [ ] Check that the owner may name the client and its project publicly.
- [ ] Write the approved copy in PT and EN with the same meaning.
- [ ] Update the design system summary in PT and EN.
- [ ] Run `npm run ci` and read both languages in Chromium.

## Validation

- `rg -n "Porto GO" src` finds nothing, or only the past contribution the owner approved.
- `npm run ci` passes, including `scripts/professional-content.test.mjs`.
- In Chromium, the journey section shows the new WeFit text in PT and EN, with no horizontal page scroll at 320 px.

## Acceptance criteria

- [ ] The WeFit experience names the Azul project and its approved contributions in PT and EN.
- [ ] No text presents Porto GO as the current project.
- [ ] The design system project summary does not mention glass surfaces.
- [ ] `npm run ci` passes.

## Out of scope

- Private details of the client: internal system names, people, metrics, or code.
- Visual changes.

## Result

Not started.
