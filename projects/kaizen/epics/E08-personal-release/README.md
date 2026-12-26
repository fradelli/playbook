# KZ-E08 — Personal release

## Expected outcome
Application validated locally, in preview, and in production, with C# authentication, one workspace per account, minimal observability, and rollback.

## Context

- 2026-12-20, owner: a VPS hosts Kaizen instead of Vercel. On 2026-12-25, the owner confirmed that everything moves to it. The decisions are in [KZ-E17](../E17-google-sign-in-and-hosting/README.md#decisions).
- The owner confirms each database location before its first API deployment task, KZ-E15-T08 for preview and KZ-E08-T06 for production. Each provisions or verifies the Auth PostgreSQL first and hands off a shared database when selected. KZ-E08-T01 and KZ-E08-T03 own the Prisma setup.

## Order
| Task    | Depends on       | Outcome                                                          |
| ------- | ---------------- | ------------------------------------------------------------------ |
| KZ-E08-T01 | KZ-E06-T05, KZ-E07-T05, KZ-E15-T08, KZ-E17-T02, KZ-E17-T05 | Web and Auth API preview published                                  |
| KZ-E08-T02 | KZ-E08-T01          | Access control and integrity boundaries validated in preview |
| KZ-E08-T03 | KZ-E08-T02, KZ-E08-T06, KZ-E05-T05 | Web production connected to the prepared API                        |
| KZ-E08-T04 | KZ-E08-T03          | Operations and rollback validated                                      |
| KZ-E08-T05 | KZ-E08-T04          | Personal MVP released                                                 |
| [KZ-E08-T06](T06-prepare-api-production.md) | KZ-E08-T02, KZ-E15-T08, Owner confirms the production database location, Owner provides production Google and email credentials | API production prepared |

## Out of scope
- Additional environments without proven need.

## Closing criteria
- [ ] Local, preview, and production use documented configurations.
- [ ] Secrets are not versioned.
- [ ] Access and rollback were tested.
