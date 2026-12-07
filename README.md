<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/logo/momo-logo-256.png" height="144px" alt="Momo">
  <h1>
    momo / design-assets
  </h1>
</div>

<div align="center">
  <b>The cow of Momo: a drawn logo, a pixel sign, their colours and the files made from them.</b><br/>
  SVG is drawn by one script from the sprite, nothing is edited by hand.
</div>

<div align="center">
  🇬🇧 English · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## The logo

A drawn cow head with one eye winking, the main picture of Momo for READMEs, Storybook, sites and avatars. The source is `source/momo-logo.png`, 1280 by 1280, made with Gemini. `scripts/logo.mjs` cuts away the empty border, leaves 4% around the head and writes square files.

| File | What |
| --- | --- |
| `png/logo/momo-logo-{32,64,128,256,512,1024}.png` | the logo in PNG, side in the name, palette PNG up to 512 |
| `png/logo/momo-logo-{32,64,128,256,512,1024}.webp` | the same in WebP, 1.4 kB to 57 kB |

## The sign

A pixel cow 20 by 16, the same one `momo` draws in the terminal. Its pixels live in `tokens/sprite.json`, one letter per colour.

| File | What |
| --- | --- |
| `svg/mark/momo-mark.svg` | the cow in colour, for READMEs, docs and sites |
| `svg/mark/momo-mark-mono-black.svg`, `-mono-white.svg` | one colour, for print and for dark or busy backgrounds |
| `png/mark/momo-mark-*-{240,480,960}.png` | the same in PNG, width in the name |
| `png/avatar/momo-avatar-512.png` | a square avatar for GitHub and npm |
| `tokens/colors.json` | the colours of the cow and of the terminal wordmark |

Links to a file go to `https://raw.githubusercontent.com/momo-framework/design-assets/main/<path>`, so a README on GitHub and on npm shows the same picture.

## Colours

| Token | Hex | Where |
| --- | --- | --- |
| `horn` | `#fcd34d` | horns |
| `hide` | `#f8fafc` | the head |
| `spot` | `#334155` | spots |
| `ear` | `#f9a8d4` | ears and cheeks |
| `eye` | `#0f172a` | eyes |
| `muzzle` | `#fda4af` | the muzzle |
| `nostril` | `#be185d` | nostrils |

## Build

```bash
npm install
npm run build
```

`scripts/build.mjs` writes `svg/mark` from `tokens/sprite.json` and `tokens/colors.json`. The PNG files of the mark are screenshots of those SVGs. `scripts/logo.mjs` writes `png/logo` from `source/momo-logo.png` with sharp.

## License

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
