# Fradelli mascot

## Role

Keep the shared institutional character recognizable across Fradelli, Kaizen, and Suna.

## Use when

The owner requests a scene, pose, portrait, banner, image edit, or prompt featuring the shared mascot. Apply this workflow even when the request is part of a larger design task.

## Do not use when

Keep anatomy overlays, training heat maps, and muscle atlas SVGs in the product's atlas workflow. Use the general creative workflows for unrelated subjects.

## Inputs

Read the [v1 guide](../../../brands/fradelli/mascot/v1/README.md) and [master prompt](../../../brands/fradelli/mascot/v1/master-prompt.txt) from this Playbook checkout. Resolve the filenames below beside the guide. Use the owner's requested composition, destination, and any source image to edit.

## Steps

1. Inspect `portrait.png` for the face and `cover.png` for proportions. Inspect `turnaround.png` for full-body, side, or rear views. Choose an approved scene for pose guidance if useful. Keep the originals as anchors across revisions.
2. Start each English prompt with the complete master prompt verbatim. Append only the scene direction, framing, lighting, action, mood, color, camera, and finish. For edits, identify the base image and the requested change, keeping all unrelated details. For rear views keep the visor on the front of the head.
3. For a prompt alone, provide the English prompt, Brazilian Portuguese translation, and exact files to attach. For a requested image, attach the actual portrait and cover on every generation, including retries. Add the turnaround where applicable and the base image for edits. Use the host's reference-capable image tool. File names in prose alone cannot condition the image.
4. Inspect each result against the references at full size and intended crop. Check visor margins, eyes, smile, silhouette, head and shoulder proportions, hands, materials, and absence of atlas seams. Correct visible drift using the originals before delivery. Keep generated variations separate from approved sources.

## Done when

The prompt preserves the master and names the references, or each requested image has been visually checked against the attached sources.

## Output

Return the requested prompt or the verified images. Keep the exact prompt and reference list with saved deliverables for reproduction.

## Stop and ask

Resolve missing assets from the Playbook first. If a required source is still missing, identify it and request that file. If reference-based generation is unavailable, provide the prompt and attachment list and disclose that rendering is pending.

## Standards

- [Shared rules](../rules.md)
- [Official mascot guide](../../../brands/fradelli/mascot/v1/README.md)
