---
id: PB-E03-T22
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Show brand kit variants

## Objective

Show the preferred brand kit for Suna and Kaizen and let viewers choose either edition.

## Inputs

- `brands/suna/` and `brands/kaizen/` contain the Vivid assets and the supplied variant archives.
- `viewer/src/components/BrandKit.tsx` renders the project kit.

## Deliverables

- The Suna Solid and Kaizen Aurora Padrão folders and original ZIPs.
- A selector that updates the preview, colors, guide, and downloads.

## Subtasks

- [x] Archive both original kits and verify the supplied files against Git.
- [x] Add each preferred version to its brand manifest and serve its assets and ZIP.
- [x] Add the version selector to the viewer.

## Validation

- Run the roadmap and viewer tests, viewer typecheck, and build.
- Confirm both versions can be selected and each download serves the matching kit.

## Acceptance criteria

- [x] Suna opens with Solid selected and Kaizen opens with Aurora Padrão selected.
- [x] Both project pages offer Vivid with its original previews and ZIP download.
- [x] The preferred editions download their supplied ZIPs byte for byte.

## Result

The viewer selects the preferred editions by default. Both Vivid kits retain their existing URLs.

Merged in [Playbook PR #192](https://github.com/fradelli/playbook/pull/192) as `a2ab623`. CI passed the roadmap check and viewer build. The viewer server served both guides, the 60 preview images, and both ZIP downloads for each project. The Solid and Aurora Padrão ZIP responses matched the supplied archives byte for byte.
