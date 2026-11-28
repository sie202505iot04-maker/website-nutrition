// Renders every route in headless Chromium and saves static HTML (titles, meta, JSON-LD, content) for SEO.
import { preview } from 'vite'
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getRoutes } from './routes.mjs'

// 1) a full Playwright install (local dev / CI), 2) playwright-core + @sparticuz/chromium (Linux build hosts such as Vercel),
// 3) neither: skip. The site still works as an SPA; only the static HTML snapshots are missing.
const require = createRequire(import.meta.url)
async function launch() {
  try {
    return await require('playwright').chromium.launch()
  } catch (e) {
    if (process.platform !== 'linux') throw e
    const spx = require('@sparticuz/chromium')
    const sparticuz = spx.default ?? spx
    const { chromium } = require('playwright-core')
    return chromium.launch({ executablePath: await sparticuz.executablePath(), args: sparticuz.args, headless: true })
  }
}
let browser
try {
  browser = await launch()
} catch (e) {
  console.warn(`prerender: skipped (${e.code || e.message.split('\n')[0]}). Site still works as an SPA.`)
  process.exit(0)
}
const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'silent' })
const base = 'http://localhost:4179'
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
