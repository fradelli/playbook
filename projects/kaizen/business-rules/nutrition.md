# Nutrition limits

What Kaizen does not do with the nutrition program. The rules of its screens are not published yet.

<a id="kz-br-087"></a>

### KZ-BR-087 · Kaizen does not recommend foods

- **Status:** Approved
- **Rule:** Kaizen shows the choices the user wrote in the nutrition program and never recommends foods by itself.
- **Trigger:** A user opens a nutrition program or a day.
- **Preconditions:** None.
- **Result:** Only the meals and options of the program appear.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Options | A lunch with two options | The user opens the day | Only those two options appear |

<a id="kz-br-088"></a>

### KZ-BR-088 · Kaizen does not keep a calorie count

- **Status:** Approved
- **Rule:** Kaizen does not add up the calories the user eats.
- **Trigger:** A user records a meal.
- **Preconditions:** None.
- **Result:** The meal is recorded with no calorie total.
- **Exceptions:** A calorie range that the user wrote in the program can be shown.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Record | A day with three recorded meals | The user opens the day | No total of calories eaten appears |

<a id="kz-br-089"></a>

### KZ-BR-089 · Missing values are never estimated

- **Status:** Approved
- **Rule:** A value missing from the nutrition program stays missing, and Kaizen never fills it with an estimate.
- **Trigger:** A nutrition program with a missing value is shown or saved.
- **Preconditions:** None.
- **Result:** The value stays empty until the user writes it.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No quantity | A food with no quantity | The user opens the meal | The food appears with no quantity |
