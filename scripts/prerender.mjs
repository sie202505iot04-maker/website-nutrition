// Renders every route in headless Chromium and saves static HTML (titles, meta, JSON-LD, content) for SEO.
import { preview } from 'vite'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getRoutes } from './routes.mjs'

const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'silent' })
const base = 'http://localhost:4179'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const shell = readFileSync('dist/index.html', 'utf8')
let n = 0
for (const { path } of getRoutes()) {
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.waitForFunction(() => document.title && !document.title.startsWith('Nowa — Where') || location.pathname === '/', null, { timeout: 8000 }).catch(() => {})
  await page.waitForTimeout(300)
  const { head, body } = await page.evaluate(() => {
    const keep = [...document.head.querySelectorAll('[data-rh], title')].map((el) => el.outerHTML).join('\n    ')
    const main = document.getElementById('root').cloneNode(true)
    main.querySelectorAll('canvas, [aria-hidden="true"] svg').forEach((c) => c.remove())
    return { head: keep, body: main.innerHTML }
  })
  const html = shell
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const out = path === '/' ? 'dist/index.html' : join('dist', path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  n++
}
await browser.close()
server.httpServer.close()
console.log(`prerender: ${n} routes written`)
