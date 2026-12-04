# KZ-E08 — Personal release

## Expected outcome
Application validated locally, in preview, and in production, with access by invitation, one workspace per account, minimal observability, and rollback.

## Order
| Task    | Depends on       | Outcome                                                          |
| ------- | ---------------- | ------------------------------------------------------------------ |
| KZ-E08-T01 | KZ-E06-T05, KZ-E07-T05, KZ-E15-T07, KZ-E15-T08, KZ-E13-T02 | Preview published                                                  |
| KZ-E08-T02 | KZ-E08-T01          | Access control and integrity boundaries validated in preview |
| KZ-E08-T03 | KZ-E08-T02, KZ-E05-T05 | Production prepared                                                 |
| KZ-E08-T04 | KZ-E08-T03, KZ-E08-T06 | Operations and rollback validated                                      |
| KZ-E08-T05 | KZ-E08-T04          | Personal MVP released                                                 |
| [KZ-E08-T06](T06-prepare-api-production.md) | KZ-E08-T02, KZ-E15-T08 | API production prepared |

## Out of scope
- Public sign-up.
- Additional environments without proven need.

## Closing criteria
- [ ] Local, preview, and production use documented configurations.
- [ ] Secrets are not versioned.
- [ ] Access and rollback were tested.
