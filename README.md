<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    momo / design-assets
  </h1>
</div>

<div align="center">
  <b>The cow of Momo, its colours and the files made from them.</b><br/>
  SVG is drawn by one script from the sprite, nothing is edited by hand.
</div>

<div align="center">
  🇬🇧 English · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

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
node scripts/build.mjs
```

It writes `svg/mark` from `tokens/sprite.json` and `tokens/colors.json`. The PNG files are screenshots of those SVGs.

## License

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
