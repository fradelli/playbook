# Organizations

What an Organization user can reach and what the Organization sees in the MVP.

<a id="su-br-052"></a>

### SU-BR-052 · An Organization user reaches only its Organization

- **Status:** Approved
- **Rule:** An Organization user sees and acts only on its Organization and, when assigned, its units and courts; access to another Organization is refused.
- **Trigger:** An Organization user reads or changes data.
- **Preconditions:** The user acts in an Organization context.
- **Result:** Data of the user's Organization is available; data of any other Organization is forbidden.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The Organization and Academy context rules are an open decision in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own data | A user of Organization A | The user opens the agenda of A | The agenda shows |
| Other Organization | The same user | The user opens a reservation of Organization B | It is forbidden |
| Assigned unit | A user assigned to unit 1 of Organization A | The user opens courts of unit 2 | It is forbidden |

<a id="su-br-053"></a>

### SU-BR-053 · An Organization sees payments, agenda, and reservation status

- **Status:** Approved
- **Rule:** In the MVP, an Organization sees its pending and overdue payments, its agenda by day or week, and reservation status by court and time.
- **Trigger:** An Organization user opens the Organization area.
- **Preconditions:** None.
- **Result:** These three views are available for the Organization's own courts.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Agenda | Reservations on Monday and Wednesday | The user opens the week agenda | Both reservations show with their status, court, and time |
| Payments | One `pending` and one `paid` payment | The user opens pending and overdue payments | Only the `pending` one shows |
