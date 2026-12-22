// Build gate: the static HTML carries the English content without JavaScript, and the 3D chunk is not preloaded.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8')
const fail = []
const count = (re) => (html.match(re) || []).length
const expect = (what, got, want) => got === want || fail.push(`${what}: expected ${want}, found ${got}`)

expect('<h1>', count(/<h1[\s>]/g), 1)
expect('<main>', count(/<main[\s>]/g), 1)
expect('project entries', count(/<li class="card"/g), 9)
expect('FAQ answers', count(/<div class="qa">/g), 5)
const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
for (const needle of ['$400', '$500', '$700', '$199', '$1,200–$4,500+', '2–7 business days', 'Built by GrowthSite', 'Concept build (demo business)', 'Green 73 Team', '3D gallery of all builds']) {
  if (!text.includes(needle)) fail.push(`missing in static HTML: "${needle}"`)
}
if (/<link[^>]+modulepreload[^>]+vendor-3d/.test(html)) fail.push('vendor-3d is modulepreloaded')

const assets = resolve(root, 'dist/assets')
for (const file of readdirSync(assets).filter((f) => f.endsWith('.js') && !f.startsWith('vendor-3d') && !f.startsWith('GoldScene'))) {
  const code = readFileSync(resolve(assets, file), 'utf8')
  if (/(from|import)\s*["']\.\/vendor-3d/.test(code)) fail.push(`${file} statically imports vendor-3d`)
}
if (fail.length) {
  console.error('check-prerender FAILED:\n - ' + fail.join('\n - '))
  process.exit(1)
}
console.log(`check-prerender OK (${text.length} characters of text, 9 entries, 1 H1)`)
