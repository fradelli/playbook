---
id: KZ-E07-T04
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E07-T03]
---

# Show safety and provenance

## Objective

Show the version, origin, unknowns, and caveats of the nutrition content.

## Inputs

- `docs/plans/nutrition/E07.md`: epic plan.
- `prisma/models/nutrition.prisma`: the version, dates, professional status, approval, use policy, and unknowns stored with the plan since KZ-E17-T09.
- `docs/guides/NUTRITION.md`: nutrition guide.
- `docs/migration/MIGRATION-MANIFEST.md`: origin of the migrated content.
- `src/features/nutrition/`: feature code.
- `docs/plans/pwa/OFFLINE-MAP.md`: section "Planned areas".

## Expected behavior

- Offline, the notices and the provenance are shown with the plan stored on the device (`read offline`).

## Deliverables

- Provenance metadata and contextual notices.

## Subtasks

- [ ] Identify date, version, and authorship when known.
- [ ] Distinguish confirmed fact from documented interpretation.
- [ ] Show guidance to seek professional assessment when applicable.
- [ ] Show that a plan written by the person has no professional review.
- [ ] Minimize the personal data presented.

## Validation

- Compare each notice and metadata value shown with the plan stored in the test database.

## Acceptance criteria

- [ ] Every notice and metadata value shown (date, version, authorship) matches the plan stored in the workspace.
- [ ] Content marked as interpretation or unknown in the stored plan is labeled as such and never shown as a confirmed prescription.

## Result

Not started.
