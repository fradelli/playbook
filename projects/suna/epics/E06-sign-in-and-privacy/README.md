# SU-E06 — Sign-in and privacy

## Expected outcome

Every sign-in method works the same on the Suna domain, and people can read how their data is used.

## Context

- Replaces the Jira epics KAN-37 and KAN-233.

## Scope

- Destination after sign-in.
- End-to-end tests of sign-in and of the expired session.
- Google, email, and the privacy policy.

## Out of scope

- The authentication endpoints, which [SU-E04](../E04-csharp-api/README.md) builds.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E06-T01](T01-unify-sign-in-destinations.md) | SU-E04-T08 | Every method follows SU-BR-067 |
| [SU-E06-T02](T02-test-sign-in-and-expired-session.md) | SU-E06-T01 | Browser tests cover the link and the session |
| [SU-E06-T03](T03-configure-auth-providers.md) | SU-E03-T01, SU-E04-T04, SU-E04-T07, Owner creates the Google and email provider credentials | Both methods work on the Suna domain |
| [SU-E06-T04](T04-publish-privacy-policy.md) | SU-E00-T01, Owner approves the policy wording | The policy is public before sign-in |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] A person signs in on the Suna domain with each method.
