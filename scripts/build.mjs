import fs from 'node:fs'

const root = new URL('..', import.meta.url)
const { sprite } = JSON.parse(fs.readFileSync(new URL('tokens/sprite.json', root)))
const { mark } = JSON.parse(fs.readFileSync(new URL('tokens/colors.json', root)))
const colours = Object.fromEntries(Object.values(mark).map(({ key, value }) => [key, value]))
const mono = { 'mono-black': '#0f172a', 'mono-white': '#f8fafc' }

function draw(paint) {
  const width = sprite[0].length
  const height = sprite.length
  const cells = sprite.flatMap((row, y) => [...row].flatMap((pixel, x) => {
    const fill = paint(pixel)
    return fill ? [`<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`] : []
  }))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * 12}" height="${height * 12}" shape-rendering="crispEdges">${cells.join('')}</svg>\n`
}

const out = new URL('svg/mark/', root)
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(new URL('momo-mark.svg', out), draw(pixel => colours[pixel]))
for (const [name, fill] of Object.entries(mono)) {
  fs.writeFileSync(new URL(`momo-mark-${name}.svg`, out), draw(pixel => (pixel === '.' ? null : fill)))
}
