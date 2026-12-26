---
id: PB-E06-T05
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T04]
external: [Owner finishes the VPS configuration, Owner confirms the board address and the database and backup locations]
---

# Publish the board on the VPS

## Objective

The owner can open the board over HTTPS, and its data can be restored from a backup outside the VPS.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Operation" and "Open questions".
- `fradelli/dotnet-suna-api: Dockerfile` — the image model.
- `projects/kaizen/epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md` — the HTTPS proxy shared by the products.
- `standards/general/branches-and-releases.md`.

## Deliverables

- A container image that runs without a privileged user.
- A workflow that publishes a commit approved by CI.
- The daily backup outside the VPS.
- `board/docs/operations.md` with publishing, rollback, backup, and restore.

## Subtasks

- [ ] Record the owner answers about address, database, and backup storage.
- [ ] Build and publish the image, and run `migrate` before the new version starts.
- [ ] Trust forwarded headers only from the proxy.
- [ ] Schedule the backup and an alert when it fails.
- [ ] Restore a backup into an empty database, and roll back one version.

## Validation

- `curl -I` on the board address returns a valid certificate and a redirect from HTTP.
- The restored database has the same row count in every table as its source.
- `git grep` finds no secret value or VPS access detail.

## Acceptance criteria

- [ ] The board answers only over HTTPS.
- [ ] The database port is not reachable from the internet.
- [ ] `board/docs/operations.md` records one restore with its date and duration.
- [ ] A rollback returns the previous version.
- [ ] A failed backup reaches the owner.

## Out of scope

- Importing the roadmap: PB-E06-T06 creates it, and PB-E06-T16 runs the final one.

## Result

Not started.
