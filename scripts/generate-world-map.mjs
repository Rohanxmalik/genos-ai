// Builds public/images/world-map.svg, the dotted world map behind the About section.
// The map never changes, so it is generated once here instead of in every visitor's browser
// (the dotted-map library is about 350 KB of country data).
// Run: node scripts/generate-world-map.mjs
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import DottedMap from 'dotted-map'

const map = new DottedMap({ height: 100, grid: 'diagonal' })

// Same settings the component used before: tiny circles, pale yellow at 25% opacity.
const raw = map.getSVG({ radius: 0.22, color: '#FFFF7F40', shape: 'circle', backgroundColor: 'transparent' })
const viewBox = raw.match(/viewBox="([^"]+)"/)?.[1]
if (!viewBox) throw new Error('dotted-map output has no viewBox')

const round = (n) => String(Math.round(Number(n) * 100) / 100)
const dots = [...raw.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map(
  ([, cx, cy]) => `<circle cx="${round(cx)}" cy="${round(cy)}" r=".22"/>`,
)
if (dots.length < 1000) throw new Error(`unexpected dot count: ${dots.length}`)

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><g fill="#ffff7f" fill-opacity=".25">${dots.join('')}</g></svg>\n`
const out = fileURLToPath(new URL('../public/images/world-map.svg', import.meta.url))
writeFileSync(out, svg)
console.log(`wrote ${out}: ${dots.length} dots, ${(svg.length / 1024).toFixed(0)} KB, viewBox ${viewBox}`)
