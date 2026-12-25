---
id: KZ-E17-T01
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Decide the sign-in library and the hosting constraints

## Objective

Approve how Kaizen signs people in with Google, keeps their sessions, and stays portable from Vercel to a VPS or AWS.

## Context

- Kaizen runs on Next.js with Prisma and Neon. It has no accounts, and `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` records the fixed workspace.
- The earlier hosting decision selected a temporary Next.js sign-in implementation while the C# API was deferred.
- Sign-up is open, so the decision must limit abuse without an invitation list.
- The Google-only Next.js authentication choice records the earlier plan. [KZ-E15-T01](../E15-accounts-and-csharp-api/T01-define-csharp-api-architecture.md) records the C#-first decision. This task retains its hosting evidence and open checkpoint.

## Decisions

- 2026-12-10, owner: Google is the only sign-in method, and any Google account may sign up. Replaced on 2026-12-25 by the decisions of [KZ-E15](../E15-accounts-and-csharp-api/README.md#decisions).
- 2026-12-10, owner: Vercel hosts Kaizen for now; a VPS or AWS may replace it later. Replaced on 2026-12-20.
- 2026-12-20, owner: a VPS hosts Kaizen, and the domain is `appkaizen.com.br`. KZ-E17-T02 updates the approved decision document.

## Inputs

- `docs/decisions/DATABASE-AND-ORM.md` — Prisma, Neon, and the connection limits.
- `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` — local, preview, and production environments.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — decision this one replaces.
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — cookie, renewal, and safe return rules worth keeping.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md` — what may be stored about a person.
- `fradelli/playbook: docs/decisions/frontend-deployment-target.md` — the Vercel tiers and the deploy rules already used in Fradelli.
- `fradelli/nestjs-suna-api: src/modules/auth/application/use-cases/google-sign-in/` — Google token checks to use as reference.

## Deliverables

- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md`, approved by the owner.
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` marked as deferred, with a link to the new decision.

## Subtasks

- [ ] Compare at least two sign-in libraries that work with Next.js and Prisma, and recommend one.
- [ ] Define where sessions live, how long they last, and how sign-out ends them.
- [ ] Define the cookie attributes and the cookie domain for local, preview, and production.
- [ ] Define how the owner's account is recognized, so that it keeps the existing records.
- [ ] Define the limits against abuse of open sign-up.
- [ ] List the Vercel features Kaizen may use, and how each one is replaced on a VPS or AWS.
- [ ] Define the domain layout: production address, stable preview address, and registrar.
- [ ] Get the owner's approval and record it with the date.

## Validation

- Inspect the decision: every subtask has a section with a chosen option and the reason.
- The documentation checks of the Kaizen CI pass.

## Acceptance criteria

- [ ] The decision names one sign-in library and where sessions are stored.
- [ ] The decision states how the owner's account keeps the records created before sign-in existed.
- [ ] The decision lists every Vercel feature Kaizen uses, with its replacement on a VPS or AWS.
- [ ] The decision names the production and preview addresses.
- [ ] The owner's approval is recorded with its date.

## Out of scope

- Application code: KZ-E17-T03 to KZ-E17-T05.
- The C# API: KZ-E15.

## Result

Not started.
