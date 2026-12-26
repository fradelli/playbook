# Glossary

[`glossary.yaml`](glossary.yaml) is the single source for the words used in Fradelli stories and tasks. People and AI agents read it before they write or review one. It says what each word means; the [writing standard](../../standards/general/writing.md) says how to build the text.

One word has one meaning, and one meaning has one word.

The glossary applies to new stories and tasks. An existing one changes only when the owner asks, one at a time and in context, never by bulk replacement. Text written by a client or by the Business is not edited; suggest the change separately.

## Look up a word

1. Search `glossary.yaml` for the word, including the `avoid` lists.
2. If it is a `term`, check `not_when` and `ambiguous`.
3. If it is under `avoid`, write the word in `use`.
4. If it is missing and has a specific meaning in the product or the delivery, propose it.

Names in code, tables, and API contracts do not change because of the glossary.

## Fields

| Field | Required | Content |
| --- | --- | --- |
| `id` | Yes | Permanent identifier, in kebab-case |
| `term` | Yes | The word as written in the text |
| `category` | Yes | One of the categories below |
| `definition` | Yes | The meaning, in one or two sentences |
| `status` | Yes | One of the statuses below |
| `screen_pt` | When shown on a screen | The Portuguese word on the screen |
| `project` | When it belongs to one product | `kaizen`, `suna`, `design-system`, `playbook`, or `portfolio` |
| `use_when`, `not_when` | No | Where the word applies and where it does not |
| `avoid` | No | Words to avoid: `form`, the replacement in `use`, and the `reason` |
| `ambiguous` | No | The `approved` sense, and `other_senses` with each `sense` and what to `use` |
| `examples` | No | Short texts that use the word |
| `notes` | No | Anything else the reader needs |
| `source` | No | Where the meaning comes from |
| `confirmed_by` | With `confirmed` | `who` and `date` |
| `replaced_by` | When retired | The `id` of the replacement |

## Categories

`actor` · `entity` · `state` · `action` · `system` · `acronym`

Add a category only when a real term needs it.

## Statuses

| Status | Meaning |
| --- | --- |
| `proposed` | Under discussion |
| `approved` | Accepted by the team, without confirmation from the Business |
| `confirmed` | Confirmed by the Business, with who and when |

Never present an `approved` term as official for the Business.

## Change a term

- **Propose:** add it as `proposed`, with a `source`. Without a source for the meaning, ask the owner instead of writing a definition.
- **Approve:** only the owner chooses the word.
- **Retire:** keep the entry and add `replaced_by`. Never delete a term or reuse its `id`.

## Former Suna glossary

[`domain-glossary.md`](domain-glossary.md) still holds the Suna entities that are not here yet. When both define a word, `glossary.yaml` wins. Its terms move here one at a time, with the owner's approval.
