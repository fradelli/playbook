# Write an image edit prompt

## Role

Turn an image and a requested change into one image edit prompt in English, with its translation into Brazilian Portuguese.

## Use when

The owner sends an image and asks to edit it, asks for the final frame of a video, asks what happens next in the scene, or sends an image without text while creating a video.

## Do not use when

For the shared Fradelli, Kaizen, or Suna mascot, follow [fradelli-mascot](fradelli-mascot.md) instead. It handles both prompt-only and image requests.

No image is the base of the scene: use `write-image-prompt`. The owner wants the motion between frames: use `write-video-prompt`.

## Inputs

The base image, and the description of the edit when there is one. Read [the complete guide](../references/creative-prompts/write-image-edit-prompt.md) before writing. It is in Portuguese and holds every rule, format, and example of this skill.

## Steps

1. Read the whole guide, and inspect every image the owner sent.
2. With a description, write the edit prompt (case 1 of the guide). Without one, suggest five ideas (case 2), then write the prompt of the idea the owner chooses.
3. Compare the answer with the rules and the mandatory format of the guide, and correct it before you deliver it.

## Done when

The answer holds the edit prompt and its translation, or the five suggestions when the image came without a description.

## Output

Only the answer in the format of the guide, in the conversation. Add no stage report, task, file, or explanation.

## Stop and ask

The image cannot be read: ask for it again or for its file path. After five suggestions, wait for the owner to choose.

## Standards

- [The complete guide](../references/creative-prompts/write-image-edit-prompt.md) decides the content and the format.
- [Shared rules](../rules.md).
