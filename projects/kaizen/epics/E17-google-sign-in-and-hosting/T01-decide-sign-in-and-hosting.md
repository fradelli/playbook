---
id: KZ-E17-T01
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Define the hosting and domain requirements

## Objective

Confirm the Kaizen VPS hosting and domain requirements before the domain and TLS setup.

## Context

- Kaizen PR #118 merged the original hosting decision. Use its hosting and domain sections as the evidence for this task.
- [KZ-E15-T01](../E15-accounts-and-csharp-api/T01-define-csharp-api-architecture.md) owns the C# authentication architecture. KZ-E17-T02 records the VPS and domain configuration once the domain setup runs.

## Decisions

- 2026-12-10, owner: Google is the only sign-in method, and any Google account may sign up. Replaced on 2026-12-25 by the decisions of [KZ-E15](../E15-accounts-and-csharp-api/README.md#decisions).
- 2026-12-10, owner: Vercel hosts Kaizen for now; a VPS or AWS may replace it later. Replaced on 2026-12-20.
- 2026-12-20, owner: a VPS hosts Kaizen, and the domain is `appkaizen.com.br`. KZ-E17-T02 updates the approved decision document.

## Inputs

- `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` — local, preview, and production environments.
- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — the merged hosting and domain requirements in sections 8 and 9.
- `fradelli/playbook: projects/kaizen/epics/E17-google-sign-in-and-hosting/README.md` — the approved VPS, TLS, and domain decisions.

## Deliverables

- Hosting and domain evidence for KZ-E17-T02, with production and stable preview addresses and the approved VPS requirements.

## Subtasks

- [ ] Compare the merged hosting evidence with the owner's VPS, Docker, HTTPS proxy, and Cloudflare decisions.
- [ ] Confirm the production and stable preview addresses derived from the purchased domain. Record any hosting prerequisite for KZ-E17-T02.

## Validation

- Compare the addresses, container and proxy requirements in the merged decision and the owner-approved Playbook entries.

## Acceptance criteria

- [ ] Hosting evidence names the approved VPS, container and HTTPS proxy requirements, and Cloudflare DNS.
- [ ] The production and stable preview addresses are recorded for KZ-E17-T02.

## Out of scope

- DNS and TLS configuration and the hosting document update: KZ-E17-T02.
- Authentication architecture and session design: KZ-E15-T01.

## Result

Not started.
