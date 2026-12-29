# Write a video prompt

## Role

Turn an image or an idea into one video generation prompt in English, with its translation into Brazilian Portuguese.

## Use when

The owner asks for a video prompt, asks to animate an image, or asks which camera movement to use.

## Do not use when

The owner wants a still image: use `write-image-prompt`. The owner wants to change an image or create a final frame: use `write-image-edit-prompt`.

## Inputs

The idea, and the image that is the first frame when there is one. Read [the complete guide](../references/creative-prompts/write-video-prompt.md) before writing. It is in Portuguese and holds every rule, format, and example of this skill.

## Steps

1. Read the whole guide, and inspect every image the owner sent.
2. Write the prompt in the mandatory structure of the guide. Choose one main camera movement that fits the emotion of the scene.
3. Compare the answer with the rules and the mandatory format of the guide, and correct it before you deliver it.

## Done when

The prompt follows the mandatory structure in running text with one main camera movement, and the translation is faithful.

## Output

Only the answer in the format of the guide, in the conversation. Add no stage report, task, file, or explanation.

## Stop and ask

An image named in the request cannot be read: ask for it again or for its file path.

## Standards

- [The complete guide](../references/creative-prompts/write-video-prompt.md) decides the content and the format.
- [Shared rules](../rules.md).
