# fradelli brand guide

How to use the name and symbol of fradelli, the company behind products such as Kaizen and Suna. The files are in this folder; the Playbook and Design system pages of the viewer show and download them.

## Meaning

FDLL comes from the initials behind the company name. Each product keeps a brand of its own; this one identifies the company.

## Symbol

- Keep the white FDLL letters in uppercase, in their positions, on the rounded black square.
- Do not crop the symbol, invert its colors, add effects, or redraw the letters.
- Leave at least 25% of the square width free on each side. The exports already include this space.
- Prefer a light background when the outline of the square has to show: the square is hard to tell from a dark one.

## Name

Write **fradelli** in lowercase, in Figtree ExtraBold 800. The lockup files already contain the drawn name, so they need no font. Interface colors and fonts come from the [design system](https://github.com/fradelli/design-system), not from this guide.

## Institutional mascot

Use the [official v1 identity guide](mascot/v1/README.md) and [master prompt](mascot/v1/master-prompt.txt) for Kaizen and Suna institutional artwork. The mascot complements the company symbol. Keep the existing lockups and social avatars intact.

## Files

| Use | Files |
| --- | --- |
| Header | `exports/lockup/fradelli-horizontal-on-dark-2048.png`, `exports/lockup/fradelli-horizontal-on-light-2048.png` |
| Square space | `exports/lockup/fradelli-stacked-on-dark-2048.png`, `exports/lockup/fradelli-stacked-on-light-2048.png` |
| Symbol alone | `exports/symbol/`: transparent, or on an opaque dark or light background, at 1024, 512, and 256 px |
| Social networks | `exports/social/fradelli-avatar-1024.png`, `exports/social/fradelli-og-1200x630.png` |
| Next.js application | `nextjs/` |

`on-dark` files go on dark backgrounds and `on-light` files on light ones. Lockups have a transparent background.

## Next.js

1. Copy `nextjs/app/` to `app/` or `src/app/`, after checking for older icons in the same path.
2. Copy `nextjs/public/icons/` to `public/icons/`.
3. List `icon-192.png` and `icon-512.png` in the web app manifest with the purpose `any`, and `maskable-512.png` with the purpose `maskable`.

## Limits

- There is no vector file and no inverted version in this kit.
- The four letters are hard to read at 16 and 24 px. Prefer 32 px or more.
