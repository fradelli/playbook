---
id: KZ-E15-T04
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T03]
external: [Owner creates the local Google OAuth client]
---

# Implement magic link and Google sign-in

## Objective

Let people create or access a Kaizen account with a Google identity or magic link after proving email ownership.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — approved sign-in methods.
- `fradelli/dotnet-suna-api: docs/authentication.md` — mail delivery, magic-link lifecycle, shared sessions, and provider verification.
- `fradelli/dotnet-suna-api: tests/Suna.IntegrationTests/GoogleSignInTests.cs` and `tests/Suna.IntegrationTests/MagicLinkTests.cs` — baseline sign-in cases.
- `fradelli/nextjs-kaizen-app: docs/decisions/PRIVACY-AND-OPERATIONS.md` — production signup gate and operational limits.
- [Google ID-token verification](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) — verified address and provider authority checks. Kaizen keeps its server redirect flow.

## Deliverables

- `POST /auth/magic-link/request`, `POST /auth/magic-link/consume`, and Google OIDC start and callback operations in `openapi/kaizen-api.json`.
- A purpose-bound magic-link challenge store, localized email through local capture and approved SMTP, and provider configuration in `docs/authentication.md`.
- A public-signup switch and shared creation limits that the password method can reuse.
- An operator procedure to establish the first verified owner while public signup is closed.

## Subtasks

- [ ] Use a supported OIDC library for server-side authorization-code flow with PKCE, state and nonce. Verify issuer, audience, signature, expiry and verified email. Use `sub` as Google identity.
- [ ] For a new address where Google does not establish current mailbox control, require Kaizen's own email proof. For a matching existing account, require the approved linking proof before attaching a new Google subject.
- [x] Acknowledge every well-formed magic-link request uniformly. Queue delivery before checking account eligibility. Bind the link to a purpose and trusted Kaizen origin. Store a digest, expire and replace pending links, and consume each link once through POST.
- [ ] Make account creation and identity linking idempotent under concurrent requests. Route both methods through KZ-E15-T03 and share registration limits by address, normalized email, and global volume across all methods.
- [ ] Check the signup switch when issuing signup challenges and again when creating an account. Keep permitted sign-in for existing accounts available when signup is disabled.
- [ ] Provision the first owner with the approved operator flow, binding the expected Google subject after successful provider verification. Record sanitized evidence and hand the stable account ID to workspace binding in KZ-E17-T04.

## Validation

- Integration tests cover expired, used, replaced, and unknown links, a plain GET, concurrent consumption, disabled signup, and delivery failure.
- Tests cover Google cancellation, each rejected credential, a changed Google email, a missing mailbox proof, a conflicting identity, and successful cross-method linking.
- The local inbox proves link delivery, locale, and the configured callback origin.

## Acceptance criteria

- [ ] With signup enabled, Google and magic link can each create an account after verification. The same person reaches the same account through both methods after the required linking proof.
- [ ] Without verified mailbox ownership, an enrollment creates no account. With signup disabled, new account creation is refused and permitted existing sessions remain usable.
- [x] A magic link opened by a `GET` request is not consumed.
- [x] A repeated or concurrent consume produces at most one session.
- [ ] Request responses and throttling reveal no account existence, and logs contain no email addresses, provider tokens, or challenges.

## Out of scope

- Passwords: [KZ-E15-T10](T10-add-password-enrollment-and-sign-in.md).
- Screens: [KZ-E17-T03](../E17-google-sign-in-and-hosting/T03-add-google-sign-in.md).

## Result

In progress. The first of two pull requests is merged: `fradelli/dotnet-kaizen-api` PR #3, `dc5f1ea`.

- Delivered the magic link, email by SMTP, the shared limits, and the signup switch. The contract is in its `docs/authentication.md`.
- The seven CI jobs passed on the merged head `d123ace`. Locally, 29 unit and 84 integration tests passed, and the real flow worked with the local inbox.
- Requests wait in memory, so a crash loses them. A failed delivery is not repeated.
- Not tested: a real email provider, and the rejection of a token of another purpose, because only one purpose exists. No independent review ran.
- Remaining: Google, identity linking, and the first owner.
