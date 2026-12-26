# Suna brand guide

How to use the Suna name and symbol. The files are in this folder; the project page of the viewer shows and downloads them.

## Meaning

Suna (砂) means sand in Japanese, and it sounds like *sun*. Four grains of sand seen under a microscope, each with its own shape, stand for the variety of people who play sand sports.

## Symbol

- Keep the four grains together, with their colors, shapes, proportions, positions, and orientation.
- Do not crop the symbol, add effects or elements, or make a single-color version.
- Leave at least 25% of the visible symbol width free on each side, also between the symbol and the name.

| Position | Name | Artwork color |
| --- | --- | --- |
| Top left | Gold | `#FFD21A` |
| Top right | Green | `#10D986` |
| Bottom left | Orange | `#FF7915` |
| Bottom right | Purple | `#9147FA` |

These four values describe the pixels of the artwork. Interface colors come from the [design system](https://github.com/fradelli/design-system), not from this guide.

## Name

Write **suna** in lowercase, in Figtree ExtraBold 800. The lockup files already contain the drawn name, so they need no font.

## Files

| Use | Files |
| --- | --- |
| Header | `exports/lockup/suna-horizontal-on-dark-2048.png`, `exports/lockup/suna-horizontal-on-light-2048.png` |
| Vertical space | `exports/lockup/suna-stacked-on-dark-2048.png`, `exports/lockup/suna-stacked-on-light-2048.png` |
| Symbol alone | `exports/symbol/`: transparent, or on an opaque dark or light background, at 1024, 512, and 256 px |
| Social networks | `exports/social/suna-avatar-1024.png`, `exports/social/suna-og-1200x630.png` |
| Next.js application | `nextjs/` |

`on-dark` files go on dark backgrounds and `on-light` files on light ones. Lockups have a transparent background.

## Next.js

1. Copy `nextjs/app/` to `app/` or `src/app/`, after checking for older icons in the same path.
2. Copy `nextjs/public/icons/` to `public/icons/`.
3. List `icon-192.png` and `icon-512.png` in the web app manifest with the purpose `any`, and `maskable-512.png` with the purpose `maskable`.

## Limits

- There is no vector file. Use a PNG of enough size and do not enlarge it.
- At 16 px the four colors stay visible, but part of the space between the grains is lost.
- `sources/suna-logo-source.png` is the original artwork, with the earlier colors. Use the exports for the current identity.
