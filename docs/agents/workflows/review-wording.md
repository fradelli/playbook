# Review the wording

## Role

Compare a story or task with the glossary and the writing standard, and suggest changes. The review is a warning: it never blocks a delivery.

## Use when

The owner asks for a wording review, or a new story or task has a complete draft.

## Do not use when

The text is code, a pull request, or a business rule. To find missing facts or decisions in a task, use `refine-task`.

## Inputs

The text to review, the [glossary](../../glossary/glossary.yaml), and the [writing standard](../../../standards/general/writing.md).

## Steps

1. Identify the text as a story or a task, new or existing, and who wrote it. Change nothing yet.
2. Search for words listed under `avoid` and for words used outside their approved sense. Read each one in context. Skip quoted screen text, code names, paths, and commands.
3. List new terms: words with a specific meaning in the product or the delivery that the glossary does not have. Mark the ones that look like synonyms of an existing term.
4. Check the text against rules W-1 to W-12 that apply to its type.
5. Report each finding with the exact text and a suggested replacement. When the meaning is unclear, ask instead of suggesting.
6. Ask the owner which changes to apply, and which new terms to register and with which word. For each new term, show the complete entry and its source.
7. Apply only what the owner accepted. Register an accepted term as `approved`; use `confirmed` only when the Business confirmed it, with who and when.

## Done when

Every finding has a suggestion or a question, and only accepted changes were made. Rejected suggestions stay out of the text and do not stop the delivery.

## Output

A table with columns: text, finding (word to avoid, wrong sense, new term, synonym, or rule number), suggestion. Then the proposed glossary entries and the questions. When there are no findings, say so in one line.

## Stop and ask

Before registering or retiring a term, before editing an existing story or task, and when a definition has no source. For text written by a client or by the Business, only suggest; never edit it.

## Standards

- [Glossary](../../glossary/README.md).
- [Writing standard](../../../standards/general/writing.md).
