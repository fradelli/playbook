# Player profile

What a player profile holds, when it is complete, and how sports and levels work.

<a id="su-br-012"></a>

### SU-BR-012 · An account has at most one player profile

- **Status:** Approved
- **Rule:** An account has at most one player profile.
- **Trigger:** A signed-in person creates a player profile.
- **Preconditions:** The person is signed in.
- **Result:** The first profile is created; a second one is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| First profile | An account without a player profile | The person creates one | The profile is created |
| Second profile | An account with a player profile | The person tries to create another | It is refused and the existing profile stays |

<a id="su-br-013"></a>

### SU-BR-013 · A complete profile has a name, a main sport, and its level

- **Status:** Approved
- **Rule:** A player profile is complete only with a display name, a main sport, and a level for that sport.
- **Trigger:** A player profile is created, changed, or read.
- **Preconditions:** None.
- **Result:** The profile reports complete, incomplete with the missing fields, or missing.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Complete | A profile with name, main sport, and level | The profile is read | It is complete |
| No level | A profile with name and main sport only | The profile is read | It is incomplete and names the level as missing |
| Blank name | A profile whose name is only spaces | The profile is read | It is incomplete and names the display name as missing |
| No profile | An account without a profile | The profile is read | It is missing |

<a id="su-br-014"></a>

### SU-BR-014 · The MVP sports are futevolei, beach tennis, and beach volleyball

- **Status:** Approved
- **Rule:** In the MVP, a player chooses a sport from futevolei, beach tennis, and beach volleyball.
- **Trigger:** A player chooses a sport.
- **Preconditions:** None.
- **Result:** One of the three sports is accepted; any other is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Listed sport | A player setting a main sport | The player chooses beach tennis | It is accepted |
| Other sport | A player setting a main sport | The player chooses padel | It is refused |

<a id="su-br-015"></a>

### SU-BR-015 · A player has exactly one main sport

- **Status:** Approved
- **Rule:** A player has exactly one main sport.
- **Trigger:** A player sets or changes the main sport.
- **Preconditions:** None.
- **Result:** The chosen sport replaces the previous main sport.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Change | A player whose main sport is futevolei | The player chooses beach tennis | Beach tennis is the only main sport |

<a id="su-br-016"></a>

### SU-BR-016 · A level is a self-declared signal per sport

- **Status:** Approved
- **Rule:** A player declares a level for each sport they play; the level is a discovery signal, not proof of ability.
- **Trigger:** A player declares a level, or the product compares levels.
- **Preconditions:** The player has chosen the sport.
- **Result:** The product may warn about a level mismatch but never changes the player's level by itself.
- **Exceptions:** None.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Declare | A player with futevolei as a sport | The player declares a level for futevolei | The level is saved for futevolei only |
| Mismatch | An intermediate player and a match for advanced players | The player opens the match | The product may warn; the player's level stays intermediate |

<a id="su-br-017"></a>

### SU-BR-017 · Each sport uses a level scale

- **Status:** Approved
- **Rule:** Each sport uses a level scale, and a chosen level must belong to the scale of that sport.
- **Trigger:** A player chooses a level for a sport.
- **Preconditions:** The sport has a scale.
- **Result:** A level of the sport's scale is accepted; a level of another scale or an inactive level is refused.
- **Exceptions:** A level that becomes inactive stays valid on the profiles that already have it.
- **Decision:** 2026-12-15, owner, PB-E00-T03. The first scale keeps `beginner`, `intermediate`, and `advanced` and adds `rookie`.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Valid level | Beach tennis uses a scale with `rookie` | A player chooses `rookie` for beach tennis | It is accepted |
| Other scale | A level that belongs only to another sport's scale | A player chooses it for beach tennis | It is refused |
| Inactive level | A level made inactive after a player chose it | Another player tries to choose it | It is refused; the first player keeps it |

<a id="su-br-018"></a>

### SU-BR-018 · A returning sport restores its level

- **Status:** Approved
- **Rule:** A sport the player never used starts without a level, and returning to a sport used before restores its saved level.
- **Trigger:** A player changes the main sport.
- **Preconditions:** None.
- **Result:** A new sport asks for a level; a sport used before brings back its saved level.
- **Exceptions:** A saved level that is no longer valid for the sport's scale is not restored.
- **Decision:** 2026-12-15, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| New sport | A futevolei player who never played beach tennis | The player switches to beach tennis | No level is set for beach tennis |
| Returning | A player who left futevolei at `advanced` | The player switches back to futevolei | The level is `advanced` again |

<a id="su-br-073"></a>

### SU-BR-073 · The Player area needs a complete profile

- **Status:** Approved
- **Rule:** The Player area opens only with a complete player profile; Organization, Academy, and Admin contexts never require one.
- **Trigger:** A signed-in user enters a context.
- **Preconditions:** None.
- **Result:** A missing or incomplete profile leads to the profile onboarding, and then to the page the user wanted; other contexts open directly.
- **Exceptions:** None.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Incomplete | A user whose profile has no level | The user opens the Player area | The onboarding opens |
| Completed | The same user, who came from a reservation page | The user completes the profile | The reservation page opens |
| Organization | A user with an Organization and no player profile | The user opens the Organization | It opens without onboarding |

<a id="su-br-074"></a>

### SU-BR-074 · Onboarding suggests the name and saves only on continue

- **Status:** Approved
- **Rule:** The profile onboarding suggests the account name, selects no sport or level in advance, and saves nothing until the player continues.
- **Trigger:** A user opens the profile onboarding.
- **Preconditions:** The player profile is missing or incomplete.
- **Result:** Continuing saves the name, sport, and level together; leaving before that saves nothing.
- **Exceptions:** Values already saved in an incomplete profile show instead of the suggestion.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| First time | An account named "Ana" without a player profile | The onboarding opens | The name shows "Ana" and can be edited; no sport or level is selected |
| Leaves | A user who filled the form | The user leaves without continuing | Nothing is saved |
| Continues | A user who filled the three fields | The user continues | The profile is saved and complete |

<a id="su-br-075"></a>

### SU-BR-075 · A display name has 2 to 80 characters

- **Status:** Approved
- **Rule:** A display name has 2 to 80 characters, not counting spaces at its start or end.
- **Trigger:** A player saves a display name.
- **Preconditions:** None.
- **Result:** A name in the range is saved without the outer spaces; any other is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Valid | The name " Ana " | The player saves it | It is saved as "Ana" |
| Too short | The name " A " | The player saves it | It is refused |
| Too long | A name with 81 characters | The player saves it | It is refused |

<a id="su-br-076"></a>

### SU-BR-076 · Levels are deactivated, never deleted

- **Status:** Approved
- **Rule:** A sport level in use is deactivated, never deleted, and a change in what the levels mean creates a new scale with a mapping from the old one.
- **Trigger:** Suna changes the levels of a sport.
- **Preconditions:** None.
- **Result:** Saved levels stay readable; names, descriptions, and order can change without changing what a level means.
- **Exceptions:** None.
- **Decision:** 2026-12-21, owner, PB-E00-T03.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Retire a level | A level that players have saved | Suna retires it | It becomes inactive and those profiles still show it |
| New meaning | A scale whose levels need new meanings | Suna changes them | A new scale is created and each old level maps to a new one |
