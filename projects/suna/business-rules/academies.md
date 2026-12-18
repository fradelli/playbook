# Academies

How an Academy sells plans, how a player's access and uses are counted, and who sees them.

## Plans

<a id="su-br-054"></a>

### SU-BR-054 · An Academy is independent from any Organization

- **Status:** Approved
- **Rule:** An Academy is independent from any Organization, and one account can own or work in several Academies and Organizations.
- **Trigger:** A user creates or joins an Academy.
- **Preconditions:** None.
- **Result:** The Academy exists on its own, with no Organization required.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No Organization | A user with no Organization | The user creates an Academy | The Academy is created |
| Several | A user who owns Organization A | The user creates Academies X and Y | The account holds A, X, and Y |

<a id="su-br-055"></a>

### SU-BR-055 · A plan's terms decide its behavior, never its name

- **Status:** Approved
- **Rule:** A plan has a name, a price and currency, validity in positive whole calendar days, an optional total of uses, an optional weekly limit, and an active state; its name never changes how it behaves.
- **Trigger:** An Academy creates or edits a plan.
- **Preconditions:** None.
- **Result:** A plan with valid terms is saved; validity of zero, a negative, or a fraction of a day is refused.
- **Exceptions:** The price can be zero, for a trial or complimentary plan.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Valid | A plan "Monthly" with 28 days, no limits, price 150 BRL | The Academy saves it | It is saved |
| Free trial | A plan with price 0 and 7 days | The Academy saves it | It is saved |
| Zero days | A plan with validity 0 | The Academy saves it | It is refused |
| Misleading name | A plan named "Unlimited" with a weekly limit of 2 | A player uses it a third time in a week | The use is refused |

<a id="su-br-056"></a>

### SU-BR-056 · Usage limits combine

- **Status:** Approved
- **Rule:** A plan without limits is unlimited while valid; a weekly limit caps each seven-day window; a total limit caps the whole access; both apply together.
- **Trigger:** A use is registered.
- **Preconditions:** The access is active.
- **Result:** The use counts against every limit the plan has.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Unlimited | A plan with no limits | A player uses it daily | Every use is accepted while valid |
| Both limits | 8 total uses, at most 2 per week, 7 already used | The player uses it once this week | It is accepted and the total is exhausted |
| Weekly cap | At most 2 per week, 2 used this week | The player uses it again this week | It is refused |

<a id="su-br-057"></a>

### SU-BR-057 · Validity counts calendar days from activation

- **Status:** Approved
- **Rule:** Access starts on its activation date as day one and expires at the end of the last valid day in the Academy timezone.
- **Trigger:** Access is granted or read.
- **Preconditions:** None.
- **Result:** The access shows its expiration date and turns `expired` after it.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| 28 days | Access activated on July 1 with 28 days | July 28 in the Academy timezone | The access is valid |
| Next day | The same access | July 29 in the Academy timezone | The access is `expired` |

<a id="su-br-058"></a>

### SU-BR-058 · Weekly windows start at activation and never roll over

- **Status:** Approved
- **Rule:** Weekly windows are consecutive seven-day windows from the activation date; a final partial window keeps the full weekly limit, and unused uses never roll over.
- **Trigger:** A use is registered on a plan with a weekly limit.
- **Preconditions:** None.
- **Result:** The use counts in the window that contains its date.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Windows | Access activated on a Wednesday, 2 per week | Uses on the next Monday and Tuesday | Both count in the first window, which ends that Tuesday |
| Partial window | 15-day access, 2 per week | Uses on days 15 and 15 again | Both are accepted in the partial third window |
| No rollover | 2 per week, no use in the first window | The player uses it 3 times in the second window | The third use is refused |

## Access and uses

<a id="su-br-059"></a>

### SU-BR-059 · Granting copies the plan's terms

- **Status:** Approved
- **Rule:** Granting a plan copies its terms into the player's access; later plan edits apply only to new access, and deactivating a plan blocks new grants without canceling existing access.
- **Trigger:** An Academy grants, edits, or deactivates a plan.
- **Preconditions:** None.
- **Result:** Existing access keeps the terms it was granted with.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Edit | Access granted with 2 uses per week | The Academy changes the plan to 3 per week | The existing access keeps 2 per week |
| Deactivate | An inactive plan with existing access | The Academy tries to grant it | The grant is refused and existing access stays active |

<a id="su-br-060"></a>

### SU-BR-060 · A use needs active access within its limits

- **Status:** Approved
- **Rule:** A use is registered only on active access, and is refused when access is expired, exhausted, canceled, or over its weekly limit.
- **Trigger:** The Academy registers a use.
- **Preconditions:** None.
- **Result:** A use on active access within limits is registered and lowers the remaining balance.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Active | Active access with 3 uses left | The Academy registers a use | 2 uses are left |
| Exhausted | Access with 0 uses left | The Academy registers a use | It is refused |
| Scheduled | Access that starts next week | The Academy registers a use | It is refused |

<a id="su-br-061"></a>

### SU-BR-061 · A wrong use is reversed, never deleted

- **Status:** Approved
- **Rule:** A wrong use is corrected by an auditable reversal that keeps the original record.
- **Trigger:** The Academy corrects a use.
- **Preconditions:** None.
- **Result:** The balance is restored, and both the use and its reversal stay in the history.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Reverse | A use registered by mistake, 4 uses left | The Academy reverses it | 5 uses are left and the history shows the use and the reversal |

<a id="su-br-062"></a>

### SU-BR-062 · Plan access belongs to a player and has a clear status

- **Status:** Approved
- **Rule:** Plan access belongs to an existing Suna player and is `scheduled`, `active`, `exhausted`, `expired`, or `canceled`.
- **Trigger:** An Academy grants access, or the access is read.
- **Preconditions:** None.
- **Result:** Access is granted only to an existing player and always shows one status.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Existing player | A player with a Suna account | The Academy grants a plan | The access is `scheduled` or `active` by its activation date |
| No account | A student without a Suna account | The Academy tries to grant a plan | The grant is refused |

<a id="su-br-063"></a>

### SU-BR-063 · An Academy reaches only its own plans and records

- **Status:** Approved
- **Rule:** An Academy sees and changes only its own plans, access, uses, and payments.
- **Trigger:** An Academy user reads or changes data.
- **Preconditions:** None.
- **Result:** Data of another Academy is forbidden.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Other Academy | A user of Academy X | The user opens a plan of Academy Y | It is forbidden |

<a id="su-br-064"></a>

### SU-BR-064 · A player sees only their own access

- **Status:** Approved
- **Rule:** A player sees only their own plan access, with no Academy-private data.
- **Trigger:** A player opens their plans.
- **Preconditions:** None.
- **Result:** The player sees plan name, Academy, activation and expiration dates, balances, and payment and access status of their own access only.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own | A player with access at Academy X | The player opens their plans | The access shows with its dates and balances |
| Others | Another player's access at Academy X | The player tries to open it | It is forbidden |
