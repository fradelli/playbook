---
id: PB-E03-T21
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add project pages with the brand kit and the design system

## Objective

Each project has a page in the viewer with its summary, its brand kit, and the design system it uses.

## Decisions

- 2026-12-26, owner: the playbook stores the Suna, Kaizen Aurora, and fradelli brand kits, and the viewer shows them interactively.
- 2026-12-26, owner: the design system has one source of truth, because Kaizen, Suna, the personal site, and future applications share it. A change happens in one place.
- 2026-12-26, owner: the logo and its explanation belong to each project, and each project page shows the design system in use.

## Inputs

- `scripts/build-roadmap-view.mjs` — `readProject` and the document list, where profiles and brands enter the viewer data.
- `scripts/json-schema.mjs` — the supported schema keywords.
- `viewer/server.mjs` — `handle`, which serves the page and the data.
- `viewer/src/pages/Projects.tsx` — the project cards and the project filter.
- The three brand kits, which the owner provided as ZIP files on 2026-12-26.

## Deliverables

- `brands/<id>/` for `suna`, `kaizen`, and `fradelli`, with the images, a guide in English, and `brand.json`.
- `projects/<project>/profile.json` for every project.
- `scripts/project-profiles.mjs`, `scripts/brand-archive.mjs`, and `scripts/design-system-versions.mjs`, with tests.
- The page `#/project/<project>` in `viewer/src/`.

## Subtasks

- [x] Store the brand files without the shared palette that the original kits copy.
- [x] Validate profiles and brands in `npm run roadmap:check`.
- [x] Serve the brand images, a ZIP built from them, and the declared versions.
- [x] Add the project page, the summaries on the cards, and the project in the URL of Projects.
- [x] List the brand guides in Documents.

## Validation

- `npm test`, `npm run roadmap:check`, and `npm run skill:check` pass; `npm run typecheck` and `npm run build` pass in `viewer/`.
- Open `#/project/suna` with `npm run roadmap:view`, change the artwork and background, download the kit, and go back to Projects.

## Acceptance criteria

- [x] `#/project/<project>` opens from a copied address for all five projects, and the back button returns to the previous page.
- [x] The Suna page shows the `@fradelli/ui` version of each listed branch, read from its manifest.
- [x] No file in `projects/` profiles or `brands/` holds a design system version or a shared color outside the artwork colors.
- [x] The downloaded ZIP opens and holds the files of `brands/<id>/`.
- [x] No horizontal page scroll on a project page at 390 and 320 px.

## Out of scope

- Changing the logos inside the Suna and Kaizen applications.
- Publishing the viewer.

## Result

Delivered in [PR #181](https://github.com/fradelli/playbook/pull/181), merged as `9599b10` on 2026-12-26. CI passed: Roadmap check and Viewer build.

- In the browser, all five addresses opened, and back returned from the Kaizen guide to its page and then to Projects.
- The Suna page showed 0.10.0 on `develop` and 0.5.0 on `main`, read from the manifests.
- `roadmap:check` rejects a version in a profile and a shared color in a brand guide.
- The Kaizen ZIP passed `unzip -t`, and a server test covers the archive route.
- The Suna page had no horizontal scroll at 390 and 320 px.
- Not confirmed: a successful clipboard copy. The test browser showed the manual copy message.
