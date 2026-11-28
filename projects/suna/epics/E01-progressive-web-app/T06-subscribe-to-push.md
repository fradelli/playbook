---
id: SU-E01-T06
epic: SU-E01
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E01-T04, SU-E01-T05]
---

# Subscribe to push notifications

## Objective

Let a signed-in player turn push notifications on and off on each device.

## Context

- iOS delivers web push only to a site added to the home screen, from iOS 16.4.
- Browsers block or hide permission prompts that appear without a user action.

## Inputs

- `orval.config.ts` — generates the API client with the endpoints from SU-E01-T05.
- `src/app/(player)/app/profile/page.tsx` — where the notifications switch lives.
- `src/i18n/messages/pt-BR.json` — message catalog.

## Expected behavior

- A notifications switch in the player profile asks for permission only when the player turns it on.
- Turning it off deletes the subscription of that device.
- On iOS outside the installed app, the switch explains that notifications need the app on the home screen.
- A tap on a notification opens or focuses Suna at the URL in the payload.

## Deliverables

- The notifications switch and its messages.
- `push` and `notificationclick` handlers in the service worker.
- The regenerated API client.

## Subtasks

- [ ] Regenerate the API client.
- [ ] Add the switch and the permission flow.
- [ ] Handle `push` and `notificationclick` in the service worker.
- [ ] Delete the device subscription on sign-out.

## Validation

- Unit tests cover the switch states: unsupported, needs install, denied, off, and on.
- A notification sent through the API reaches an installed Android phone and an installed iPhone.
- The repository lint, type check, and test commands pass.

## Acceptance criteria

- [ ] No permission prompt appears before the player turns the switch on.
- [ ] A notification sent through the API reaches an installed Android phone and an installed iPhone, and a tap opens its URL.
- [ ] Sign-out deletes the device subscription.

## Result

Not started.
