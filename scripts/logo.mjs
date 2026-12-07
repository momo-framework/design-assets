import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = new URL('..', import.meta.url)
const source = fileURLToPath(new URL('source/momo-logo.png', root))
const out = new URL('png/logo/', root)
const sizes = [1024, 512, 256, 128, 64, 32]
const margin = 0.04

fs.mkdirSync(out, { recursive: true })

const trimmed = await sharp(source).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true })
const side = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * (1 + margin * 2))
const square = await sharp(trimmed.data)
  .extend({
    top: Math.floor((side - trimmed.info.height) / 2),
    bottom: Math.ceil((side - trimmed.info.height) / 2),
    left: Math.floor((side - trimmed.info.width) / 2),
    right: Math.ceil((side - trimmed.info.width) / 2),
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer()

for (const size of sizes) {
  const resized = sharp(square).resize(size, size, { kernel: 'lanczos3' })
  await resized.clone().png({ compressionLevel: 9, palette: size <= 512, effort: 10 }).toFile(fileURLToPath(new URL(`momo-logo-${size}.png`, out)))
  await resized.clone().webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(fileURLToPath(new URL(`momo-logo-${size}.webp`, out)))
}
