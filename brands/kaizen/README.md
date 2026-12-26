# Kaizen brand guide

How to use the Kaizen name and symbol. The files are in this folder; the project page of the viewer shows and downloads them.

## Meaning

Kaizen means continuous improvement. The sun brings the energy of summer days by the sea: the push to move, do what was planned, and make a small adjustment for tomorrow.

## Symbol

- Use the round Aurora sphere without a shadow or halo.
- Keep its gradient, orientation, and proportions. Do not add lines, rays, or textures.
- Use the same sphere on light and dark backgrounds.
- Leave at least 25% of the diameter free on each side, also between the symbol and the name.

| Position | Name | Artwork color |
| --- | --- | --- |
| 0% | Cyan | `#00D4E8` |
| 20% | Green | `#10D986` |
| 40% | Gold | `#FFD21A` |
| 60% | Orange | `#FF7915` |
| 80% | Pink | `#FF409F` |
| 100% | Purple | `#9147FA` |

These values describe the gradient of the artwork. Interface colors come from the [design system](https://github.com/fradelli/design-system), not from this guide.

## Name

Write **kaizen** in lowercase, in Figtree ExtraBold 800. The lockup files already contain the drawn name, so they need no font.

## Files

| Use | Files |
| --- | --- |
| Header | `exports/lockup/kaizen-horizontal-on-dark-2048.png`, `exports/lockup/kaizen-horizontal-on-light-2048.png` |
| Vertical space | `exports/lockup/kaizen-stacked-on-dark-2048.png`, `exports/lockup/kaizen-stacked-on-light-2048.png` |
| Symbol alone | `exports/symbol/`: transparent, or on an opaque dark or light background, at 1024, 512, and 256 px |
| Social networks | `exports/social/kaizen-avatar-1024.png`, `exports/social/kaizen-og-1200x630.png` |
| Next.js application | `nextjs/` |

`on-dark` files go on dark backgrounds and `on-light` files on light ones. Lockups have a transparent background.

## Motion

Keep the glow for special moments in the header. Change the inner light and the halo slowly, in cycles of 8 to 10 seconds, and never move, scale, or rotate the sphere. Turn the motion off with `prefers-reduced-motion: reduce`.

## Next.js

1. Copy `nextjs/app/` to `app/` or `src/app/`, after checking for older icons in the same path.
2. Copy `nextjs/public/icons/` to `public/icons/`.
3. List `icon-192.png` and `icon-512.png` in the web app manifest with the purpose `any`, and `maskable-512.png` with the purpose `maskable`.

## Limits

- There is no vector file. The original sphere has about 646 usable pixels, so larger exports are resampled.
- `sources/kaizen-logo-source.png` is the original dark artwork, before Aurora. Use the exports for the current identity.
