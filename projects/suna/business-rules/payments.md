# Payments

How Suna records the payment state of reservations and Academy plan access, and who sees it. The MVP has no payment provider: states change by hand.

<a id="su-br-047"></a>

### SU-BR-047 · Every payment has an explicit status

- **Status:** Approved
- **Rule:** Every payment has one status, `pending`, `paid`, `failed`, `refunded`, or `overdue`, and reservation, plan access, membership, and tournament flows read it explicitly.
- **Trigger:** A flow depends on whether something is paid.
- **Preconditions:** None.
- **Result:** The flow decides from the payment status, never from an assumption.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The allowed transitions are an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Paid | A reservation whose payment is `paid` | The Organization opens it | It shows as paid |
| Overdue | A plan access whose payment is `overdue` | The Academy opens it | It shows as overdue |

<a id="su-br-048"></a>

### SU-BR-048 · Only the owning context changes a payment by hand

- **Status:** Approved
- **Rule:** In the MVP, only the Organization, the Academy, or an admin changes a payment status by hand, each in its own flow.
- **Trigger:** Someone changes a payment status.
- **Preconditions:** None.
- **Result:** The owning Organization or Academy, or an admin, changes the status; anyone else is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Owner | A reservation payment of Organization A | A user of Organization A marks it `paid` | It is `paid` |
| Player | The same payment | The player tries to mark it `paid` | The change is refused |
| Other Organization | The same payment | A user of Organization B changes it | The change is forbidden |

<a id="su-br-049"></a>

### SU-BR-049 · Refunded needs a real refund

- **Status:** Approved
- **Rule:** A payment becomes `refunded` only through a real or manual refund workflow.
- **Trigger:** Someone marks a payment `refunded`.
- **Preconditions:** None.
- **Result:** The status changes only as the outcome of a refund workflow.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No workflow | A `paid` payment and no refund workflow | An operator marks it `refunded` | The change is refused |

<a id="su-br-050"></a>

### SU-BR-050 · Delinquency is visible only to its own context

- **Status:** Approved
- **Rule:** An Organization or Academy sees delinquency only of its own customers or students.
- **Trigger:** An Organization or Academy user opens payments or customers.
- **Preconditions:** None.
- **Result:** Overdue payments of its own customers show; those of other contexts never do.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own customer | A player overdue with Academy A | Academy A opens its overdue list | The player shows |
| Other context | The same player is also a customer of Organization B and owes it nothing | Organization B opens its overdue list | The player and the Academy A debt do not show |

<a id="su-br-051"></a>

### SU-BR-051 · A payment belongs to one record and keeps an audit trail

- **Status:** Approved
- **Rule:** A payment belongs to one reservation or one Academy plan access, and every status change keeps an audit record.
- **Trigger:** A payment is created or changes status.
- **Preconditions:** None.
- **Result:** The payment references exactly one record, and each change keeps who changed it, when, and from which status.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Change | A `pending` reservation payment | The Organization marks it `paid` | The payment is `paid` and the change is recorded with its author and time |
| No record | A payment without a reservation or plan access | It is created | Creation is refused |
