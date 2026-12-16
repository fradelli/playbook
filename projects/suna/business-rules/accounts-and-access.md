# Accounts and access

How a person signs in to Suna, which contexts one account holds, and what needs a session.

<a id="su-br-001"></a>

### SU-BR-001 · One account holds every context

- **Status:** Approved
- **Rule:** One person has one account and one sign-in, and that account can hold Player, Organization, Academy, and Admin contexts at the same time.
- **Trigger:** A signed-in person opens or creates a context.
- **Preconditions:** The person is signed in.
- **Result:** The new context attaches to the existing account; no second account is created.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Player adds an Organization | An account with a Player context | The person creates an Organization | The same account now has Player and Organization contexts |
| Same email, other method | An account created by magic link | The person signs in with Google using the same email | The same account opens, with its contexts |

<a id="su-br-002"></a>

### SU-BR-002 · The onboarding choice opens the first context

- **Status:** Approved
- **Rule:** The onboarding choice of Player, Organization, or Academy creates or opens the first context and never fixes the account type.
- **Trigger:** A person finishes onboarding for the first time.
- **Preconditions:** The account has no context yet.
- **Result:** The chosen context is created and opened; the person can add the other contexts later.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Chooses Academy | A new account | The person chooses Academy in onboarding | An Academy context is created and opened |
| Adds Player later | An account that started as Academy | The person creates a player profile | The account has Academy and Player contexts |

<a id="su-br-003"></a>

### SU-BR-003 · A user switches between contexts

- **Status:** Approved
- **Rule:** A user with more than one context switches between them in the app.
- **Trigger:** The user chooses another context.
- **Preconditions:** The account has at least two contexts.
- **Result:** The app shows the chosen context and acts on it only.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Switch | A user with Player and Organization contexts, in Player | The user chooses the Organization | The app shows the Organization context |
| One context | A user with only a Player context | The user opens the app | No context choice is needed |

<a id="su-br-004"></a>

### SU-BR-004 · Sign-in uses Google or a magic link

- **Status:** Approved
- **Rule:** Sign-in uses Google or an email magic link only; there is no password, and both methods open the same kind of session.
- **Trigger:** A person signs in.
- **Preconditions:** None.
- **Result:** A successful sign-in by either method opens a Suna session for the account of that email.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Google | A person with a Google account | The person signs in with Google | A Suna session opens |
| Magic link | A person with an email address | The person opens a valid magic link | A Suna session opens |
| Password | A person on the sign-in page | The person looks for a password field | There is none |

<a id="su-br-005"></a>

### SU-BR-005 · Public content needs no sign-in

- **Status:** Approved
- **Rule:** Anyone can browse public content without signing in; reservations, open matches, the player profile, and Organization or Academy work require sign-in.
- **Trigger:** A visitor opens a page or starts an action.
- **Preconditions:** None.
- **Result:** Public pages open without a session; an action that needs a session sends the visitor to sign in and back to the same place.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Public page | A visitor without a session | The visitor opens a public page | The page opens |
| Protected action | A visitor without a session | The visitor tries to reserve a court | The visitor is asked to sign in, then returns to the reservation |

<a id="su-br-006"></a>

### SU-BR-006 · Only invited emails sign in during the closed Beta

- **Status:** Approved
- **Rule:** During the closed Beta, only an email with an active invitation can request a magic link or sign in with Google.
- **Trigger:** A person requests a magic link, opens one, or signs in with Google.
- **Preconditions:** The closed Beta is active. Retire this rule at public launch.
- **Result:** An invited email signs in; any other email is refused, and no account is created before the invitation check.
- **Exceptions:** Revoking an invitation ends the open sessions and pending magic links of that email.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Invited | An email with an active invitation | The person signs in with Google | A session opens |
| Not invited | An email without an invitation | The person opens a magic link | Sign-in is refused and no account is created |
| Revoked | An invited email with an open session | The invitation is revoked | The session ends and the email can no longer sign in |

<a id="su-br-007"></a>

### SU-BR-007 · A magic link works once for 15 minutes

- **Status:** Approved
- **Rule:** A magic link signs in once and expires 15 minutes after it is sent.
- **Trigger:** A person opens a magic link.
- **Preconditions:** None.
- **Result:** A valid, unused link opens a session; an invalid, expired, or used link is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| In time | A link sent 10 minutes ago and not used | The person opens it | A session opens |
| Expired | A link sent 16 minutes ago | The person opens it | Sign-in is refused |
| Used | A link already used to sign in | The person opens it again | Sign-in is refused |

<a id="su-br-008"></a>

### SU-BR-008 · A magic link request reveals nothing about the email

- **Status:** Approved
- **Rule:** Requesting a magic link never reveals whether the email has an account or an invitation.
- **Trigger:** A person requests a magic link.
- **Preconditions:** None.
- **Result:** The response is the same for every well-formed email.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Known email | An email with an account | A magic link is requested | The usual confirmation message shows |
| Unknown email | An email with no account or invitation | A magic link is requested | The same confirmation message shows |

<a id="su-br-009"></a>

### SU-BR-009 · An account links at most one Google identity

- **Status:** Approved
- **Rule:** Google sign-in with the email of an active account links Google to that account, and an account links at most one Google identity.
- **Trigger:** A person signs in with Google.
- **Preconditions:** An account with the same email exists.
- **Result:** The first Google sign-in links that Google identity; later sign-ins with it open the same account.
- **Exceptions:** A different Google identity for an account that already has one is refused. An account that is not active is refused.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| First link | An active account created by magic link | The person signs in with Google using that email | Google is linked and a session opens |
| Other Google identity | An account already linked to one Google identity | A different Google identity with the same email signs in | Sign-in is refused |
| Inactive account | A suspended account | The person signs in with Google | Sign-in is refused |

<a id="su-br-010"></a>

### SU-BR-010 · A session lasts 14 days idle or 30 days in total

- **Status:** Approved
- **Rule:** A session ends after 14 days without use or 30 days after sign-in, and the user can sign out of the current session or of every session at once.
- **Trigger:** The user returns to the app, or signs out.
- **Preconditions:** The user has a session.
- **Result:** An active session continues; an ended one asks the user to sign in again.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Idle too long | A session last used 15 days ago | The user returns | The user signs in again |
| Total limit | A session used daily since sign-in 31 days ago | The user returns | The user signs in again |
| Sign out everywhere | A user signed in on a phone and a laptop | The user signs out of every session on the laptop | Both sessions end |

<a id="su-br-011"></a>

### SU-BR-011 · Public URLs use slugs and respect profile visibility

- **Status:** Approved
- **Rule:** User-facing entity URLs use slugs, and a public player profile at `/players/:playerSlug` respects public, friends-only, or private visibility.
- **Trigger:** Someone opens an entity URL.
- **Preconditions:** None.
- **Result:** The URL names the entity by slug; a player profile shows only what its visibility allows the viewer.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Public profile | A player with public visibility | A visitor opens `/players/<slug>` | The profile shows |
| Private profile | A player with private visibility | A visitor opens `/players/<slug>` | The profile does not show |
