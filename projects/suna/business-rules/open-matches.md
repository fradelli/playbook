# Open matches

How a player creates, shares, fills, and completes a match that others can join.

## Creation and place

<a id="su-br-029"></a>

### SU-BR-029 · A match defines its intent, visibility, place, and level policy

- **Status:** Approved
- **Rule:** Creating a match requires intent (`social`, `competitive`, or `training`), visibility (`public` or `invite_only`), sport, start and end, capacity, place mode, and level policy (`open`, `similar`, or `range`).
- **Trigger:** A signed-in player creates a match.
- **Preconditions:** None.
- **Result:** A match with every field is created; a match missing one is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Complete | All fields filled, level policy `range` from beginner to intermediate | The player creates the match | The match is created with those fields |
| Missing capacity | No capacity given | The player creates the match | Creation is refused |

<a id="su-br-030"></a>

### SU-BR-030 · A match uses one place mode

- **Status:** Approved
- **Rule:** A match uses exactly one place mode: a Suna reservation, or a manual place that proves no availability and blocks no slot.
- **Trigger:** A player creates a match.
- **Preconditions:** None.
- **Result:** The match stores one place mode; a manual-place match is shown as not confirmed by Suna.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Manual place | A player types a beach address | The player creates the match | The match shows the place and states that availability is not confirmed |
| Both modes | A player gives a reservation and a manual place | The player creates the match | Creation is refused |

<a id="su-br-031"></a>

### SU-BR-031 · A reservation-linked match follows its reservation

- **Status:** Approved
- **Rule:** A reservation-linked match needs a reservation the creator controls, in `pending_payment` or `confirmed`; sport, court, and schedule come from it and cannot change; one reservation has at most one active match.
- **Trigger:** A player creates or edits a reservation-linked match.
- **Preconditions:** None.
- **Result:** The match takes sport, court, start, and end from the reservation.
- **Exceptions:** A missing reservation is not found; another player's reservation is forbidden; a reservation in another status, or already linked to an active match, is refused.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own reservation | The creator's `confirmed` reservation for Friday 18:00 | The creator links it | The match is on Friday 18:00 at that court |
| Change schedule | A reservation-linked match | The creator edits its start time | The edit is refused |
| Already used | A reservation with an active match | The creator links it to a new match | Creation is refused |
| Foreign | Another player's reservation | The creator links it | It is forbidden |

<a id="su-br-032"></a>

### SU-BR-032 · A lost reservation cancels the match, not the other way round

- **Status:** Approved
- **Rule:** Canceling or expiring the linked reservation before play cancels the match, and canceling the match never cancels the reservation.
- **Trigger:** The linked reservation is canceled or expires, or the creator cancels the match.
- **Preconditions:** The match is linked to a reservation.
- **Result:** The match is canceled once and records why; the reservation keeps its own status.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Reservation expires | A match linked to a `pending_payment` reservation | The reservation expires before play | The match is `canceled` and records the expiration as the cause |
| Match canceled | A match linked to a `confirmed` reservation | The creator cancels the match | The reservation stays `confirmed` |

<a id="su-br-079"></a>

### SU-BR-079 · A match shows the state of its reservation

- **Status:** Approved
- **Rule:** A reservation-linked match shows whether its reservation is pending payment or confirmed.
- **Trigger:** Someone opens a reservation-linked match, or the reservation changes status.
- **Preconditions:** The match is linked to a reservation.
- **Result:** The match shows the current state of the reservation.
- **Exceptions:** A canceled or expired reservation cancels the match ([SU-BR-032](#su-br-032)).
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Pending | A match linked to a `pending_payment` reservation | A participant opens the match | It shows that the reservation is pending payment |
| Confirmed | The same match | The Organization confirms the reservation | The match shows the reservation as confirmed |

## Lifecycle and capacity

<a id="su-br-033"></a>

### SU-BR-033 · A match is open, full, canceled, or completed

- **Status:** Approved
- **Rule:** A match is `open`, `full`, `canceled`, or `completed`, and a canceled or completed match accepts no participants.
- **Trigger:** A participant joins or leaves, or the match is canceled or completed.
- **Preconditions:** None.
- **Result:** The match becomes `full` when its last spot is taken and `open` again when a spot is released; joining a canceled or completed match is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Fills | An `open` match with one spot left | A player joins | The match is `full` |
| Reopens | A `full` match | A confirmed participant leaves before the cutoff | The match is `open` |
| Terminal | A `completed` match | A player tries to join | Joining is refused |

<a id="su-br-034"></a>

### SU-BR-034 · The creator plays and cannot leave

- **Status:** Approved
- **Rule:** The creator is the first confirmed participant and cannot leave an active match; the creator cancels it instead.
- **Trigger:** A match is created, or its creator tries to leave.
- **Preconditions:** None.
- **Result:** The creator takes one spot at creation; leaving is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Creation | A player creates a match for 4 | The match is created | The creator is confirmed and 3 spots remain |
| Leave | The creator of an `open` match | The creator tries to leave | Leaving is refused; canceling is offered |

<a id="su-br-035"></a>

### SU-BR-035 · Only confirmed people take a spot

- **Status:** Approved
- **Rule:** Only confirmed players and confirmed guests take a spot, and the match shows total, confirmed, and remaining spots.
- **Trigger:** Participation or guests change.
- **Preconditions:** None.
- **Result:** Requested and waitlisted players take no spot.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Counts | A match for 4 with the creator, one confirmed player, and one guest | The match is read | It shows 4 total, 3 confirmed, 1 remaining |
| Request | The same match | A player requests to join an invite-only match | Remaining spots stay at 1 |

<a id="su-br-036"></a>

### SU-BR-036 · Capacity holds under concurrency and history stays

- **Status:** Approved
- **Rule:** Concurrent joins or approvals never exceed capacity, and participant history stays after decline, leave, removal, cancellation, and completion.
- **Trigger:** Several joins or approvals happen at once, or a participant leaves the active list.
- **Preconditions:** None.
- **Result:** Confirmed participants never exceed capacity; past participants remain visible in the match history.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Last spot race | A match with one spot | Two players join at the same moment | One is confirmed; the other is waitlisted or refused |
| History | A player who left a match | The creator opens the completed match | The player shows as `left` |

## Participation

<a id="su-br-037"></a>

### SU-BR-037 · A player has one active participation per match

- **Status:** Approved
- **Rule:** A player has at most one active participation in a match.
- **Trigger:** A player joins or requests to join a match.
- **Preconditions:** None.
- **Result:** A second active participation is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Duplicate | A player confirmed in a match | The player joins it again | It is refused |
| After leaving | A player who left a match | The player joins it again while spots remain | The player is confirmed |

<a id="su-br-038"></a>

### SU-BR-038 · A public match confirms at once or waitlists when full

- **Status:** Approved
- **Rule:** Joining a public match confirms at once while spots remain; when it is full, the join goes to the waitlist if the waitlist is on, and is refused otherwise.
- **Trigger:** A signed-in player joins a public match.
- **Preconditions:** The match is `open` or `full`.
- **Result:** The player is confirmed, waitlisted, or refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The waitlist setting and promotion order are open decisions in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Spot left | A public match with spots | A player joins | The player is confirmed |
| Full, waitlist on | A full public match with the waitlist on | A player joins | The player is waitlisted |
| Full, waitlist off | A full public match with the waitlist off | A player joins | Joining is refused |

<a id="su-br-039"></a>

### SU-BR-039 · An invite-only match needs the creator's approval

- **Status:** Approved
- **Rule:** Joining an invite-only match creates a request that only the creator confirms or declines.
- **Trigger:** A signed-in player asks to join an invite-only match.
- **Preconditions:** None.
- **Result:** The player is `requested`; the creator's confirmation makes the player `confirmed`, and a decline makes the player `declined`.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Request | An invite-only match | A player asks to join | The player is `requested` and takes no spot |
| Approve | A `requested` player | The creator confirms | The player is `confirmed` |
| Not the creator | A `requested` player | Another participant tries to confirm | The action is forbidden |

<a id="su-br-040"></a>

### SU-BR-040 · An invite-only match stays out of public discovery

- **Status:** Approved
- **Rule:** An invite-only match never appears in public discovery.
- **Trigger:** Someone lists open matches.
- **Preconditions:** None.
- **Result:** Only public matches are listed; an invite-only match opens only from its link.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| List | One public and one invite-only match for futevolei | A player lists futevolei matches | Only the public match shows |

<a id="su-br-041"></a>

### SU-BR-041 · The creator manages guests by name only

- **Status:** Approved
- **Rule:** The creator can add a guest by display name only; this creates no account, and only the creator adds, edits, or removes the guest.
- **Trigger:** The creator manages a guest.
- **Preconditions:** A spot is free.
- **Result:** The guest takes one confirmed spot, with no profile, rating, or public history.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Add guest | A match with a free spot | The creator adds a guest named "Ana" | Ana takes a spot and no account is created |
| Not the creator | A match with a guest | A participant tries to remove the guest | The action is forbidden |

<a id="su-br-042"></a>

### SU-BR-042 · A match link is public to read and safe to open

- **Status:** Approved
- **Rule:** Every match has a stable link that anyone can read; joining requires sign-in, and crawler or preview requests never change participation.
- **Trigger:** Someone opens or previews a match link.
- **Preconditions:** None.
- **Result:** The link shows privacy-safe match data, including a clear state for full, canceled, and completed matches; after sign-in the visitor returns to the same match.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Visitor | A visitor without a session | The visitor opens the link | The match shows without private contact data |
| Join | The same visitor | The visitor taps join | The visitor signs in and returns to the match before joining |
| Preview | A messaging app fetches the link preview | The preview loads | No participation is created |
| Canceled | A canceled match | A visitor opens the link | The page states it is canceled and offers no join |

<a id="su-br-043"></a>

### SU-BR-043 · Participation is frozen after the cutoff

- **Status:** Approved
- **Rule:** Participation cannot change after the cancellation or completion cutoff.
- **Trigger:** A participant leaves, or the creator removes or confirms someone.
- **Preconditions:** None.
- **Result:** Changes before the cutoff apply; changes after it are refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The cutoffs are open decisions in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Before | A match before its cutoff | A participant leaves | The participant is `left` |
| After | A match past its cutoff | A participant leaves | Leaving is refused |

<a id="su-br-078"></a>

### SU-BR-078 · Only the creator removes a participant

- **Status:** Approved
- **Rule:** Only the creator removes another participant from a match.
- **Trigger:** Someone removes a participant.
- **Preconditions:** The match is before its cutoff ([SU-BR-043](#su-br-043)).
- **Result:** The removed participant frees the spot and stays in the match history.
- **Exceptions:** A participant other than the creator can leave by themselves before the cutoff.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Creator | A `full` match | The creator removes a confirmed participant | The spot is free and the match is `open` |
| Not the creator | A match with two confirmed participants | One tries to remove the other | The action is forbidden |

## Completion and suggestions

<a id="su-br-044"></a>

### SU-BR-044 · Rebook and rematch need explicit confirmation

- **Status:** Approved
- **Rule:** Rebooking a court or creating a rematch never creates a reservation or a match without the creator's explicit confirmation.
- **Trigger:** The creator chooses rebook or rematch on a completed match.
- **Preconditions:** The match is `completed`.
- **Result:** A prefilled form opens; nothing is created until the creator confirms.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Rebook | A completed reservation-linked match | The creator chooses rebook | The reservation path opens and no reservation exists yet |
| Rematch | A completed match | The creator chooses rematch and confirms | A new match is created |

<a id="su-br-045"></a>

### SU-BR-045 · Matches show no ratings or rankings in the MVP

- **Status:** Approved
- **Rule:** In the MVP, a match shows no ratings, rankings, achievements, or skill changes.
- **Trigger:** Someone views a match, including a completed one.
- **Preconditions:** None.
- **Result:** The match shows participation and status only.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Completed | A completed match | A participant opens it | No rating, ranking, achievement, or skill control shows |

<a id="su-br-046"></a>

### SU-BR-046 · Player suggestions are opt-in and never act for anyone

- **Status:** Approved
- **Rule:** Player suggestions list only opted-in players of the same sport and a compatible level, never use live location, and never enroll or message anyone.
- **Trigger:** The creator views suggestions after creating a match.
- **Preconditions:** None.
- **Result:** The list is short and its order is deterministic; sharing the match link stays the main action.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The opt-in model and the candidate limit are open decisions in [discrepancies](discrepancies.md).

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Not opted in | A player of the same sport and level who did not opt in | The creator views suggestions | The player is not listed |
| Select | A listed player | The creator selects the player | The player is neither enrolled nor messaged |
| Empty | No compatible opted-in player | The creator views suggestions | The list is empty and link sharing stays available |
