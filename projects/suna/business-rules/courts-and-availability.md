# Courts and availability

How an Organization offers courts and time slots, and what players can find and select.

<a id="su-br-019"></a>

### SU-BR-019 · An Organization manages its own active or inactive courts

- **Status:** Approved
- **Rule:** An Organization manages only its own courts, and each court is active or inactive.
- **Trigger:** An Organization user creates, edits, activates, or deactivates a court.
- **Preconditions:** The user acts in the Organization context that owns the court.
- **Result:** The change applies to that court; the same action on another Organization's court is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own court | An Organization with court A | Its user deactivates court A | Court A is inactive |
| Other court | Court B of another Organization | The same user edits court B | The action is refused |

<a id="su-br-020"></a>

### SU-BR-020 · An inactive court is neither reserved nor found

- **Status:** Approved
- **Rule:** An inactive court cannot be reserved and never appears in discovery.
- **Trigger:** A player searches for courts or requests a reservation.
- **Preconditions:** The court is inactive.
- **Result:** The court is left out of results, and a reservation for it is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Discovery | An inactive court with free slots | A player searches by its sport | The court is not listed |
| Reservation | An inactive court | A player requests one of its slots | The request is refused |

<a id="su-br-021"></a>

### SU-BR-021 · The Organization controls availability

- **Status:** Approved
- **Rule:** The Organization is the source of truth for court availability, and a court can be reserved only in an available slot.
- **Trigger:** A player requests a reservation.
- **Preconditions:** None.
- **Result:** A request for an available slot proceeds; a request outside published availability is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Available | A slot the Organization published | A player requests it | The request proceeds |
| Not published | A time the Organization did not publish | A player requests it | The request is refused |

<a id="su-br-022"></a>

### SU-BR-022 · Availability windows are valid and do not overlap

- **Status:** Approved
- **Rule:** An invalid availability window is refused, and availability cannot overlap under the overlap rule of the Organization's courts.
- **Trigger:** An Organization publishes or edits availability.
- **Preconditions:** None.
- **Result:** A valid, non-overlapping window is saved; an invalid or overlapping one is refused with the reason.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The overlap rule is an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Valid | A free court on Monday | The Organization publishes 18:00 to 19:00 | The window is saved |
| End before start | A free court | The Organization publishes 19:00 to 18:00 | The window is refused |
| Overlap | A window 18:00 to 19:00 on court A | The Organization publishes 18:30 to 19:30 on court A | The window is refused |

<a id="su-br-023"></a>

### SU-BR-023 · Players find courts by sport, availability, and price

- **Status:** Approved
- **Rule:** A player filters courts by sport, availability, and price, and can select only a slot that is available now; discovery shows no private Organization data.
- **Trigger:** A player searches for courts or selects a slot.
- **Preconditions:** None.
- **Result:** Results list active courts with available slots that match the filters; selecting a slot that is no longer available is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. What discovery shows without a session is an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Filter | Courts for futevolei and beach tennis | A player filters by futevolei | Only futevolei courts with available slots show |
| Slot taken meanwhile | A slot that another reservation confirmed after the search | The player selects it | The selection is refused |
| Private data | An Organization with internal notes and customer data | A player opens its court | No internal or customer data shows |
