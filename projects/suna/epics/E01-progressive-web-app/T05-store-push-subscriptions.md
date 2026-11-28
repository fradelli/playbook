---
id: SU-E01-T05
epic: SU-E01
project: suna
repository: fradelli/nestjs-suna-api
depends_on: [SU-E01-T01]
---

# Store push subscriptions and send notifications

## Objective

Give the API endpoints to save and delete a player's push subscriptions and a service that other modules call to notify a player.

## Context

- Web Push needs a VAPID key pair; the private key stays in the API environment.
- The API has the `auth` and `players` modules; product events do not exist yet, so this task delivers the service and the modules that build each event call it.

## Inputs

- `src/modules/players/` — module layout (`application`, `domain`, `infrastructure`, `presentation`) to follow.
- `src/modules/auth/` — how an endpoint gets the signed-in player.
- `prisma/models/` — where the subscription model is added.
- `.env.example` — where the VAPID variable names are documented.
- `fradelli/nextjs-suna-app: docs/frontend/sandicts-offline-map.md` — the push events and their receivers.

## Deliverables

- A `push` module with `POST` and `DELETE` endpoints for the signed-in player's subscriptions, documented in the OpenAPI contract.
- A `PushSubscription` Prisma model and migration.
- A service that sends a payload to every subscription of a player and deletes subscriptions answered with `404` or `410`.
- VAPID variable names in `.env.example`.

## Subtasks

- [ ] Add the model and the migration.
- [ ] Add the endpoints, restricted to the signed-in player.
- [ ] Add the send service and the cleanup of expired subscriptions.
- [ ] Publish the endpoints in the OpenAPI contract.

## Validation

- Unit tests cover saving, deleting, sending, and the `410` cleanup.
- An end-to-end test rejects an unauthenticated request and a request that deletes another player's subscription.
- The repository lint, type check, and test commands pass.

## Acceptance criteria

- [ ] A signed-in player can save and delete only their own subscriptions.
- [ ] The send service delivers a payload to every subscription of a player.
- [ ] A subscription answered with `410` is deleted.
- [ ] The OpenAPI contract lists both endpoints.

## Out of scope

- Sending notifications for specific product events.

## Result

Not started.
