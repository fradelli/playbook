# Reservations

How a player reserves a court slot and how the Organization operates the reservation.

<a id="su-br-024"></a>

### SU-BR-024 · A reservation has full references and one explicit status

- **Status:** Approved
- **Rule:** A reservation always names its Organization, court, sport, date, start and end time, and player, and has one status: `pending_payment`, `confirmed`, `canceled`, `expired`, or `completed`.
- **Trigger:** A reservation is created or changes.
- **Preconditions:** None.
- **Result:** Every reservation can be read with all its references and its current status.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| New request | A player requests court A on Friday 18:00 to 19:00 | The reservation is created | It names the Organization, court A, the sport, the date, the times, the player, and its status |
| Status change | A `pending_payment` reservation | The Organization confirms it | Its status is `confirmed` |

<a id="su-br-025"></a>

### SU-BR-025 · A confirmed reservation blocks its slot

- **Status:** Approved
- **Rule:** A confirmed reservation blocks its slot, and one slot never has two active confirmed reservations, even under concurrent confirmations.
- **Trigger:** A reservation is confirmed.
- **Preconditions:** None.
- **Result:** The slot is no longer available; another confirmation for the same slot is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Block | A free slot | A reservation for it is confirmed | The slot is no longer available |
| Same slot | A slot with a confirmed reservation | Another reservation for it is confirmed | The confirmation is refused |
| Concurrent | Two requests for the same slot | Both are confirmed at the same moment | Exactly one is confirmed |

<a id="su-br-026"></a>

### SU-BR-026 · The player requests and the Organization operates

- **Status:** Approved
- **Rule:** A player requests a reservation for a valid slot, and the Organization confirms or cancels it within its authority.
- **Trigger:** A player requests a reservation, or the Organization acts on one.
- **Preconditions:** The Organization user acts in the context that owns the court.
- **Result:** The player sees the reservation and its history; the owning Organization confirms or cancels it; any other Organization is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The full lifecycle, cancellation authority, and price snapshot are open decisions in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Request | An available slot | A player requests it | A reservation is created and the player sees its status |
| Confirm | A `pending_payment` reservation on its court | The owning Organization confirms it | It is `confirmed` |
| Other Organization | A reservation on another Organization's court | An Organization user tries to cancel it | The action is refused |

<a id="su-br-027"></a>

### SU-BR-027 · A reservation changes only inside the allowed window

- **Status:** Approved
- **Rule:** A reservation can be changed or canceled only inside the allowed window before its start.
- **Trigger:** Someone changes or cancels a reservation.
- **Preconditions:** None.
- **Result:** A change inside the window applies; a change after it is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The window length is an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Inside | A reservation still inside its window | The player cancels it | It is `canceled` |
| After | A reservation past its window | The player cancels it | The cancellation is refused |

<a id="su-br-028"></a>

### SU-BR-028 · Confirmation needs a compatible payment state

- **Status:** Approved
- **Rule:** A reservation is confirmed only when its payment state is compatible with confirmation.
- **Trigger:** The Organization confirms a reservation.
- **Preconditions:** None.
- **Result:** A reservation with a compatible payment state is confirmed; any other confirmation is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. Which payment states are compatible is an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Compatible | A reservation whose payment state allows confirmation | The Organization confirms it | It is `confirmed` |
| Incompatible | A reservation whose payment `failed` | The Organization confirms it | The confirmation is refused |

<a id="su-br-077"></a>

### SU-BR-077 · A player reaches only their own reservations

- **Status:** Approved
- **Rule:** A player sees and cancels only their own reservations.
- **Trigger:** A player opens or cancels a reservation.
- **Preconditions:** The user acts as a player.
- **Result:** The action applies to the player's own reservation; any other is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own | A player with a reservation inside its change window | The player cancels it | It is `canceled` |
| Another player | A reservation of another player | The player tries to open or cancel it | It is forbidden |
