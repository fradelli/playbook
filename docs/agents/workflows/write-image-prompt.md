# Write an image prompt

## Role

Turn an idea into one image generation prompt in English, with its translation into Brazilian Portuguese.

## Use when

The owner asks for an image prompt, sends a reference image and asks for a prompt in its style, or asks to adjust an image prompt already delivered.

## Do not use when

For the shared Fradelli, Kaizen, or Suna mascot, follow [fradelli-mascot](fradelli-mascot.md) instead. It handles both prompt-only and image requests.

The owner wants to change an existing image or needs the final frame of a video: use `write-image-edit-prompt`. The owner wants motion or a video: use `write-video-prompt`.

## Inputs

The idea, an optional reference image, and the previous prompt when the request is an adjustment. Read [the complete guide](../references/creative-prompts/write-image-prompt.md) before writing. It is in Portuguese and holds every rule, format, and example of this skill.

## Steps

1. Read the whole guide, and inspect every image the owner sent.
2. Write the prompt in the mandatory order of the guide. Choose the missing elements yourself, as the guide says.
3. Compare the answer with the rules and the mandatory format of the guide, and correct it before you deliver it.

## Done when

The prompt follows the mandatory order in running text, and the translation keeps its order and meaning.

## Output

Only the answer in the format of the guide, in the conversation. Add no stage report, task, file, or explanation.

## Stop and ask

The owner clearly asks to generate the image here: ask whether to generate it or deliver only the prompt.

## Standards

- [The complete guide](../references/creative-prompts/write-image-prompt.md) decides the content and the format.
- [Shared rules](../rules.md).
