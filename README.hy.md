<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    momo / design-assets
  </h1>
</div>

<div align="center">
  <b>Momo-ի կովը, նրա գույները և դրանցից ստացված ֆայլերը։</b><br/>
  SVG-ն գծում է մեկ սկրիպտ սփրայթից, ձեռքով ոչինչ չի խմբագրվում։
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇦🇲 Հայերեն
</div>

---

## Նշանը

Պիքսելային կով 20 x 16, նույնը, որ `momo`-ն գծում է տերմինալում։ Նրա պիքսելները `tokens/sprite.json`-ում են, յուրաքանչյուր գույնին մեկ տառ։

| Ֆայլ | Ինչ |
| --- | --- |
| `svg/mark/momo-mark.svg` | գունավոր կովը README-ների, փաստաթղթերի և կայքերի համար |
| `svg/mark/momo-mark-mono-black.svg`, `-mono-white.svg` | մեկ գույնով՝ տպագրության և մուգ կամ խայտաբղետ ֆոնի համար |
| `png/mark/momo-mark-*-{240,480,960}.png` | նույնը PNG-ով, լայնությունը անվան մեջ |
| `png/avatar/momo-avatar-512.png` | քառակուսի ավատար GitHub-ի և npm-ի համար |
| `tokens/colors.json` | կովի և տերմինալի լոգոյի գույները |

Ֆայլի հղումը տանում է `https://raw.githubusercontent.com/momo-framework/design-assets/main/<ուղի>`, ուստի README-ն GitHub-ում և npm-ում ցույց է տալիս նույն նկարը։

## Գույներ

| Թոքեն | Hex | Որտեղ |
| --- | --- | --- |
| `horn` | `#fcd34d` | եղջյուրներ |
| `hide` | `#f8fafc` | գլուխ |
| `spot` | `#334155` | բծեր |
| `ear` | `#f9a8d4` | ականջներ և այտեր |
| `eye` | `#0f172a` | աչքեր |
| `muzzle` | `#fda4af` | դունչ |
| `nostril` | `#be185d` | քթանցքներ |

## Կառուցում

```bash
node scripts/build.mjs
```

Սկրիպտը գրում է `svg/mark`-ը `tokens/sprite.json`-ից և `tokens/colors.json`-ից։ PNG-ները այդ SVG-ների սքրինշոթներն են։

## Լիցենզիա

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
