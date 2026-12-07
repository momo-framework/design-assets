<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/logo/momo-logo-256.png" height="144px" alt="Momo">
  <h1>
    momo / design-assets
  </h1>
</div>

<div align="center">
  <b>Momo-ի կովը՝ նկարված լոգո, պիքսելային նշան, դրանց գույները և դրանցից ստացված ֆայլերը։</b><br/>
  SVG-ն գծում է մեկ սկրիպտ սփրայթից, ձեռքով ոչինչ չի խմբագրվում։
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇦🇲 Հայերեն
</div>

---

## Լոգոն

Նկարված կովի գլուխ, որը աչքով է անում։ Սա Momo-ի գլխավոր նկարն է README-ների, Storybook-ի, կայքերի և ավատարների համար։ Աղբյուրը `source/momo-logo.png`-ն է, 1280 x 1280, պատրաստված Gemini-ով։ `scripts/logo.mjs`-ը կտրում է դատարկ եզրերը, գլխի շուրջը թողնում է 4% և գրում քառակուսի ֆայլեր։

| Ֆայլ | Ինչ |
| --- | --- |
| `png/logo/momo-logo-{32,64,128,256,512,1024}.png` | լոգոն PNG-ով, կողմը անվան մեջ, մինչև 512-ը պալիտրայով PNG |
| `png/logo/momo-logo-{32,64,128,256,512,1024}.webp` | նույնը WebP-ով, 1,4-ից 57 կԲ |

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
npm install
npm run build
```

`scripts/build.mjs`-ը գրում է `svg/mark`-ը `tokens/sprite.json`-ից և `tokens/colors.json`-ից։ Նշանի PNG-ները այդ SVG-ների սքրինշոթներն են։ `scripts/logo.mjs`-ը sharp-ով գրում է `png/logo`-ն `source/momo-logo.png`-ից։

## Լիցենզիա

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
