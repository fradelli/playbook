# SU-E06 — Sign-in and privacy

## Expected outcome

Every sign-in method works the same on the Suna domain, and people can read how their data is used.

## Context

- Replaces the Jira epics KAN-37 and KAN-233.

## Scope

- Destination after sign-in.
- End-to-end tests of Google sign-in, magic links, and the shared session.
- Google and transactional email configuration, and the privacy policy.
- Password enrollment, sign-in, change, and recovery for the closed Beta. [SU-E06-T05](T05-decide-password-sign-in.md) defines the rules, and [SU-E06-T09](T09-qualify-authentication-for-beta.md) qualifies activation.

## Out of scope

- The Google, magic link, and base session endpoints delivered in [SU-E04](../E04-csharp-api/README.md).
- Public signup, multi-factor authentication, and password removal.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E06-T01](T01-unify-sign-in-destinations.md) | SU-E04-T08 | Every method follows SU-BR-067 |
| [SU-E06-T02](T02-test-sign-in-and-expired-session.md) | SU-E06-T01 | Browser tests cover Google, magic link, and the shared session |
| [SU-E06-T03](T03-configure-auth-providers.md) | SU-E03-T01, SU-E04-T04, SU-E04-T07, Owner creates the Google and email provider credentials | Both methods work on the Suna domain |
| [SU-E06-T04](T04-publish-privacy-policy.md) | SU-E00-T01, Owner approves the policy wording | The policy is public before sign-in |
| [SU-E06-T05](T05-decide-password-sign-in.md) | Owner approves the password lifecycle and Beta rollout rules | The rules define password setup, use, recovery, and release |
| [SU-E06-T06](T06-add-password-enrollment-and-sign-in.md) | SU-E04-T04, SU-E06-T05 | Invited people enroll a password and open the shared session |
| [SU-E06-T07](T07-add-password-change-and-recovery.md) | SU-E06-T06 | People change or recover passwords and prior sessions end |
| [SU-E06-T08](T08-add-password-sign-in-to-web.md) | SU-E06-T01, SU-E06-T07 | The web app offers the full password flow in Brazilian Portuguese |
| [SU-E06-T09](T09-qualify-authentication-for-beta.md) | SU-E06-T02, SU-E06-T03, SU-E06-T04, SU-E06-T08, Owner authorizes the password rollout | Preview proves all methods and rehearses rollback before Beta activation |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] SU-E06-T01 through SU-E06-T04 are `DONE` and a person signs in on the Suna domain with Google and with a magic link.
- [ ] The owner records the password decision, and authorized password work passes the qualification gate before activation.
