<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    momo / design-assets
  </h1>
</div>

<div align="center">
  <b>Коровка Momo, её цвета и файлы из них.</b><br/>
  SVG рисует один скрипт из спрайта, руками ничего не правится.
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · 🇷🇺 Русский · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Знак

Пиксельная корова 20 на 16, та же, что рисует `momo` в терминале. Её пиксели лежат в `tokens/sprite.json`, по букве на цвет.

| Файл | Что |
| --- | --- |
| `svg/mark/momo-mark.svg` | корова в цвете для README, документации и сайтов |
| `svg/mark/momo-mark-mono-black.svg`, `-mono-white.svg` | в один цвет для печати и тёмного или пёстрого фона |
| `png/mark/momo-mark-*-{240,480,960}.png` | то же в PNG, ширина в имени |
| `png/avatar/momo-avatar-512.png` | квадратный аватар для GitHub и npm |
| `tokens/colors.json` | цвета коровы и терминального логотипа |

Ссылка на файл идёт на `https://raw.githubusercontent.com/momo-framework/design-assets/main/<путь>`, поэтому README на GitHub и на npm показывает одну и ту же картинку.

## Цвета

| Токен | Hex | Где |
| --- | --- | --- |
| `horn` | `#fcd34d` | рога |
| `hide` | `#f8fafc` | голова |
| `spot` | `#334155` | пятна |
| `ear` | `#f9a8d4` | уши и щёки |
| `eye` | `#0f172a` | глаза |
| `muzzle` | `#fda4af` | морда |
| `nostril` | `#be185d` | ноздри |

## Сборка

```bash
node scripts/build.mjs
```

Скрипт пишет `svg/mark` из `tokens/sprite.json` и `tokens/colors.json`. PNG сняты с этих SVG.

## Лицензия

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
