---
id: SU-E06-T08
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E06-T01, SU-E06-T07]
---

# Add password sign-in and recovery to the web app

## Objective

The Suna web app gives invited people Brazilian Portuguese flows for password sign-in, setup, change, and recovery alongside Google and magic link.

## Inputs

- `fradelli/playbook: docs/decisions/suna-password-authentication.md` — approved UX and release policy, delivered by SU-E06-T05.
- `fradelli/dotnet-suna-api: openapi/suna-api.json` — password operations, delivered by SU-E06-T06 and SU-E06-T07.
- `src/features/auth/sign-in/sign-in-screen.tsx` and `src/features/auth/sign-in/components/auth-method-stack.tsx` — current sign-in UI.
- `docs/frontend/sandicts-post-login-routing.md` and `src/features/auth/protected-route/protected-route-boundary.tsx` — safe destination and session boundaries.
- `orval.config.ts`, `e2e/auth-happy-path.spec.ts`, and `e2e/fixtures/auth.fixture.ts` — contract regeneration and browser fixtures.

## Deliverables

- Sign-in, request setup, confirm setup, request reset, confirm reset, and change-password screens built with the existing auth feature and design system.
- Orval client, password flow and accessibility tests, and updated web configuration with the password entry points hidden by default.

## Subtasks

- [ ] Generate the client from the C# contract. Add password mutations to the auth data layer and use the shared session snapshot and destination resolver on login.
- [ ] Add the password choice to the existing method stack. Keep Google, Google One Tap, and magic link behavior and availability intact.
- [ ] Use labeled controls, browser autocomplete, paste, and an accessible password visibility toggle. Cover errors, same-response email confirmation, pending submissions, password policy feedback, and retry.
- [ ] Handle setup and reset link callbacks without writing until confirmation. Apply `Referrer-Policy: no-referrer` and `Cache-Control: no-store`, omit third-party scripts from callback routes, and remove the challenge from the URL after reading it into memory.
- [ ] Disable submits offline, offer an explicit retry after reconnect, and use no background queue for credentials or challenges. Clear sensitive fields after completion or navigation.
- [ ] On change or reset, clear local session state and return to sign-in. Treat invalid, expired, replaced, and used links as recoverable states with a way to request a new link.

## Validation

- Run `npm run api:check`, `npm run quality`, and `npm test`.
- Run `npm run test:e2e` with the C# contract fixtures in flag-on and flag-off CI jobs. Cover enrollment, login, change, recovery, throttling, lost connection, denied invitations, stale links, shared destinations, and session end in a second browser context.
- Run the auth scenarios in Chromium, Firefox, and WebKit and check password-manager save and autofill in Chrome and Safari.
- Check keyboard navigation, screen-reader labels and error announcements, and the sign-in layout at 320 px and 390 px.

## Acceptance criteria

- [ ] With the feature enabled, invited people can set, use, change, and recover a password through the web app with Brazilian Portuguese copy.
- [ ] Password sign-in reaches the same usable destination as Google and magic link. An unsafe requested URL is rejected by the shared resolver.
- [ ] Offline, expired link, provider failure, and disabled-feature states preserve working Google and magic link entry points when connectivity and the providers are available.
- [ ] A credential or challenge never persists in browser storage and a GET callback never changes the password.
- [ ] With the web flag off, the sign-in screen offers Google and magic link and exposes no password UI.

## Result

Not started.
