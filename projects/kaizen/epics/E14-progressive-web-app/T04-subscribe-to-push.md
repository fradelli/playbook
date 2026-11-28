---
id: KZ-E14-T04
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03]
---

# Subscribe to push notifications

## Objective

Let the user turn push notifications on and off on each device, and store each subscription so the server can reach it.

## Context

- Web Push needs a VAPID key pair; the private key stays in the server environment.
- iOS delivers web push only to a site added to the home screen, from iOS 16.4.
- Browsers block or hide permission prompts that appear without a user action.

## Inputs

- `prisma/schema.prisma` — where the subscription model is added.
- `src/app/workout/schedule-actions.ts` — pattern for Server Actions.
- `src/components/shared/app-shell/app-shell.tsx` — where the settings entry is reached.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.
- `.env.example` — where the VAPID variable names are documented.

## Expected behavior

- A notifications switch asks for permission only when the user turns it on.
- Turning it off removes the subscription of that device.
- On iOS outside the installed app, the switch explains that notifications need the app on the home screen.
- When the browser permission is denied, the switch shows how to allow it in the browser settings.

## Deliverables

- A `PushSubscription` model and migration, with endpoint, keys, user agent, and creation date.
- Server Actions to save and delete a subscription.
- `push` and `notificationclick` handlers in the service worker.
- The notifications switch, in Portuguese and English.
- VAPID variable names in `.env.example` and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the model, the migration, and the two Server Actions.
- [ ] Add the switch and the permission flow.
- [ ] Handle `push` (show the notification) and `notificationclick` (open or focus the target URL).
- [ ] Delete a subscription when the push service answers `404` or `410`.
- [ ] Document the VAPID variables and record the change in `CHANGELOG.md`.

## Validation

- Unit tests cover saving, deleting, and the `410` cleanup.
- A test notification sent from a script reaches an installed Android phone and an installed iPhone.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] No permission prompt appears before the user turns the switch on.
- [ ] Turning the switch on stores one subscription for the device; turning it off deletes it.
- [ ] A test notification reaches an installed Android phone and an installed iPhone, and a tap opens Kaizen.
- [ ] A subscription answered with `410` is deleted.

## Out of scope

- Deciding when reminders are sent; KZ-E14-T05 does it.

## Result

Not started.
