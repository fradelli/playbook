# Area name

<!--
Copy to projects/<project>/business-rules/<area-name>.md, one file per business area.
Follow the "Business rules" section of standards/general/playbook-integration.md. Delete these comments.
- Every rule is a "###" heading "<ID> · <title>", right after its anchor. "##" headings may group rules.
- IDs use the project prefix and three digits, and are never reused or renumbered.
- Required fields: Status, Rule, Trigger, Preconditions, Result, Exceptions, Decision. Write "None." when a field is empty.
- Status is Approved or Retired. A retired rule keeps its ID and adds "Replaced by" (a rule ID or "None.").
- Every rule has an examples table with at least one row; add a row for each consequential condition and edge case.
-->

One or two sentences on what this area decides and who it affects.

<a id="xx-br-001"></a>

### XX-BR-001 · A confirmed booking blocks its slot

- **Status:** Approved
- **Rule:** A confirmed booking makes its court slot unavailable to everyone else.
- **Trigger:** A player confirms a booking.
- **Preconditions:** The slot is free when the booking is confirmed.
- **Result:** The slot no longer appears as available, and a new booking for it is refused.
- **Exceptions:** None.
- **Decision:** 2026-01-15, owner.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Normal | A free slot at 18:00 | A player confirms a booking for it | The slot shows as taken |
| Same slot twice | A slot already booked | Another player tries to book it | The booking is refused and the slot stays with the first player |
