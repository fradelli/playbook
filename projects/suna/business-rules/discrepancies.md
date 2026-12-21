# Suna rule discrepancies

Differences between the Suna code and the [approved rules](README.md), and decisions the rules still wait for. Remove a row once the owner decides and the rule or the code follows.

The Suna backend moves to C# (owner decision, 2026-12-15). "Current behavior" describes the NestJS API at `fradelli/nestjs-suna-api@d2e69d1` and the web app at `fradelli/nextjs-suna-app@b62bc74` where they exist.

| Rule | Source | Current behavior | Proposed behavior | Owner decision |
| --- | --- | --- | --- | --- |
| [SU-BR-016](player-profile.md#su-br-016), [SU-BR-017](player-profile.md#su-br-017), [SU-BR-018](player-profile.md#su-br-018) | NestJS `src/modules/players` | One level for the main sport only, from the fixed values `beginner`, `intermediate`, and `advanced`; no scale and no saved level per sport | A level per sport from the sport's scale, with `rookie` added; returning to a sport restores its level | 2026-12-15: approved; the C# API implements it |
| [SU-BR-022](courts-and-availability.md#su-br-022) | Overlap rule, not decided | Not built | Define slot duration, overlap, timezone, and recurrence | Pending |
| [SU-BR-023](courts-and-availability.md#su-br-023) | Discovery exposure, not decided | Not built | Define what discovery shows without a session, exact slot exposure, and pagination | Pending |
| [SU-BR-019](courts-and-availability.md#su-br-019) | Court fields, not decided | Not built | Define the minimum court fields, where prices live, and court rules | Pending |
| [SU-BR-024](reservations.md#su-br-024), [SU-BR-026](reservations.md#su-br-026) | Reservation lifecycle, not decided | Not built | Define the initial status, the allowed transitions, who may cancel, and the price snapshot | Pending |
| [SU-BR-027](reservations.md#su-br-027) | Change window, not decided | Not built | Define how long before the start a reservation can change or be canceled | Pending |
| [SU-BR-028](reservations.md#su-br-028) | Compatible payment states, not decided | Not built | Define which payment states allow confirmation | Pending |
| [SU-BR-038](open-matches.md#su-br-038) | Waitlist, not decided | Not built | Decide whether the waitlist is always on or set by the creator, and the promotion order | Pending |
| [SU-BR-043](open-matches.md#su-br-043) | Cutoffs, not decided | Not built | Define the leave, removal, and cancellation cutoffs | Pending |
| [SU-BR-046](open-matches.md#su-br-046) | Suggestions, not decided | Not built | Define the opt-in model, the candidate limit, tie-breaking, and whether intent changes compatibility | Pending |
| Proposed: match completion and no-show | Open matches, not decided | Not built | Decide automatic or creator-confirmed completion, who records or disputes `no_show`, and which fields rebook and rematch prefill | Pending |
| Proposed: operational updates | Open matches, not decided | Not built | Decide the channel and timing of match updates and the pre-match reminder, and the opt-out | Pending |
| [SU-BR-047](payments.md#su-br-047), [SU-BR-048](payments.md#su-br-048) | Payment transitions, not decided | Not built | Define the allowed and forbidden manual transitions | Pending |
| [SU-BR-001](accounts-and-access.md#su-br-001), [SU-BR-052](organizations.md#su-br-052) | Context rules, not decided | Not built | Define ownership, membership, and context selection for Organizations and Academies | Pending |
| [SU-BR-055](academies.md#su-br-055) to [SU-BR-062](academies.md#su-br-062) | Plan states and limits, not decided as a task | Not built | Confirm that the published plan rules close the decision on plan states, validity, timezone, and limits | Pending |
| [SU-BR-042](open-matches.md#su-br-042) | Match preview and search indexing, not decided | Not built | Decide which match pages search engines may index and which fields a link preview shows, for public and invite-only matches | Pending |
| Proposed: match cost | Open matches, not decided | Not built | Decide who owes the cost of a match and how a future split shows | Pending |
| [SU-BR-052](organizations.md#su-br-052), [SU-BR-054](academies.md#su-br-054) | Organization and Academy profile fields, not decided | Not built | Define the minimum fields of each profile and which ones are public | Pending |
| [SU-BR-071](accounts-and-access.md#su-br-071) | Beta privacy policy and terms, not approved | No privacy or terms page in the web app | Approve the policy wording, and decide whether the Beta needs Terms of Use and how the data limit applies to profile, reservation, and manual payment tests | Pending |
| Proposed: match metrics | Open matches, not decided | Not built | Decide the match metrics, how long they are kept, and whether player suggestions are measured | Pending |
| [SU-BR-067](accounts-and-access.md#su-br-067) | Web app `src/features/auth/sign-in` | The sign-in page opens the requested page when there is one; a magic link opens the home page; no last active context, context choice, or no-context page | One order of destinations for every sign-in method | 2026-12-21: approved; the web app follows the rule |
| [SU-BR-073](player-profile.md#su-br-073), [SU-BR-074](player-profile.md#su-br-074) | Web app, Player area | The Player area does not check the profile; the onboarding exists only as a prototype | An incomplete profile leads to the onboarding | 2026-12-21: approved; the web app follows the rule |
