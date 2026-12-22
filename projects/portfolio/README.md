# Portfolio roadmap

Canonical status of every `PF-` epic and task. Task files do not repeat the status.

Read [CLAUDE.md](../../CLAUDE.md) first, then [ACTIVE.md](ACTIVE.md).

The portfolio is the public personal site in `developerlucaslima/dev-lucas-lima-web`, a Next.js front end that consumes `@fradelli/ui`.

## States

`PLANNED` · `READY` · `IN_PROGRESS` · `BLOCKED` · `DONE` · `CANCELLED`

## Epics

| ID | Status | Epic | Outcome |
| --- | --- | --- | --- |
| PF-E00 | READY | [Fradelli alignment](epics/E00-fradelli-alignment/README.md) | The portfolio follows the playbook rules and the Kaizen visual language on the latest `@fradelli/ui` |
| PF-E01 | PLANNED | [Professional content](epics/E01-professional-content/README.md) | The portfolio describes the owner's current work and projects |
| PF-E02 | READY | [Reach and protection](epics/E02-reach-and-protection/README.md) | Each language has its own URL, and the contact form limits repeated messages |
| PF-E03 | PLANNED | [Design system updates](epics/E03-design-system-updates/README.md) | The portfolio follows the published `@fradelli/ui` as the shared visual language changes |

## Tasks

| ID | Status | Priority | Task | Depends on |
| --- | --- | --- | --- | --- |
| PF-E00-T01 | READY | P1 | [Adopt the Kaizen visual language and `@fradelli/ui` 0.9.0](epics/E00-fradelli-alignment/T01-adopt-kaizen-visual-language.md) | — |
| PF-E00-T02 | READY | P1 | [Organize the portfolio structure and page semantics](epics/E00-fradelli-alignment/T02-organize-structure-and-semantics.md) | — |
| PF-E01-T01 | PLANNED | P2 | [Update the current project from Porto GO to Azul](epics/E01-professional-content/T01-update-current-project-to-azul.md) | PF-E00-T01 |
| PF-E02-T01 | READY | P1 | [Give each language its URL and limit contact requests](epics/E02-reach-and-protection/T01-language-urls-and-contact-limit.md) | — |
| PF-E03-T01 | PLANNED | P2 | [Replace yellow as the main color of the portfolio](epics/E03-design-system-updates/T01-adopt-new-main-color.md) | DS-E02-T19, DS-E02-T20, Maintainer publishes the `@fradelli/ui` version with both tasks |
