# SU-E16 — Frontend foundation

## Expected outcome

The Suna frontend runs on current stable libraries and has the architecture, organization, and tools of Kaizen, adapted to a separate API.

## Context

- At `540775c` the app has about 15,600 handwritten lines, and only the sign-in screens call the API. Most product screens are placeholders, so reorganizing now costs less than after the product epics.
- Suna already uses Next.js 16, React 19, Tailwind CSS 4, and `next-intl`.

## Decisions

- 2026-12-24, owner: update the libraries and reorganize the Suna frontend after Kaizen, with priority `P1`.
- 2026-12-24, owner: Suna keeps Orval, TanStack Query, and React Hook Form, because it talks to a separate API. Prisma and Server Actions of Kaizen do not apply.
- 2026-12-24, owner: Suna keeps `pt-BR` as its only locale, as [SU-BR-072](../../business-rules/accounts-and-access.md#su-br-072) states.
- 2026-12-24, owner: Suna moves from npm to pnpm.
- 2026-12-24, owner: SU-E02 aligns the design first. The library updates wait for the fonts and icons, and the layers wait for the screens, so two tasks never change the same files.

## Scope

- Library updates, pnpm, structure and message checks, and CI.
- The `domain`, `application`, `data`, and `ui` layers in every feature.

## Out of scope

- New product behavior or a visual redesign.
- The change of API, which is [SU-E04-T08](../E04-csharp-api/T08-move-frontend-to-api.md).
- The design, the icons, and the `@fradelli/ui` update, which are [SU-E02](../E02-design-system-alignment/README.md) tasks.
- The pre-commit gate, which is [SU-E00-T03](../E00-repository-governance/T03-add-pre-commit-gate.md).

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E16-T01](T01-update-frontend-libraries.md) | SU-E02-T01, SU-E02-T03 | Every library is at its newest compatible stable version |
| [SU-E16-T02](T02-move-to-pnpm.md) | SU-E16-T01 | The repository installs and runs with pnpm |
| [SU-E16-T03](T03-add-structure-and-message-checks.md) | SU-E00-T03, SU-E16-T02 | CI rejects a broken layer boundary and a missing message |
| [SU-E16-T04](T04-reorganize-auth-feature.md) | PB-E02-T02, SU-E02-T05, SU-E16-T03 | Sign-in follows the four layers |
| [SU-E16-T05](T05-reorganize-remaining-features.md) | SU-E16-T04 | Every feature follows the four layers |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] The structure check runs in CI without an exception list.
