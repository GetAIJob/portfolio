// Post-build: injects the server-rendered <App /> (English) into dist/index.html, then removes dist-ssr.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')
const entry = ['entry-server.js', 'entry-server.mjs'].map((f) => resolve(ssrDir, f)).find(existsSync)
if (!entry) throw new Error('prerender: SSR bundle not found in dist-ssr')

const { render } = await import(pathToFileURL(entry).href)
const markup = render()
let html = readFileSync(htmlPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: empty <div id="root"></div> not found')
html = html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
// English is needed before hydration: fetch its chunk in parallel with the entry.
const en = readdirSync(resolve(root, 'dist/assets')).find((f) => /^en-.*\.js$/.test(f))
if (en) html = html.replace('</head>', () => `  <link rel="modulepreload" crossorigin href="/assets/${en}">\n  </head>`)
writeFileSync(htmlPath, html)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: injected ${markup.length} characters of markup`)
