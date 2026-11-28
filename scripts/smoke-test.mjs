// End-to-end smoke test: run `npm run build && npm run preview` first (port 4173), then `npm run test:e2e`.
import { createRequire } from 'node:module'
import { getRoutes } from './routes.mjs'
const { chromium } = createRequire(import.meta.url)('playwright')

const BASE = process.env.BASE_URL || 'http://localhost:4173'
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log(`${pass ? '✓' : '✗'} ${name}${info ? ' — ' + info : ''}`) }

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })

// 1. every route, three widths: renders, has h1 + title + description + canonical, no console errors, no overflow
const widths = [390, 768, 1440]
const linkSet = new Set()
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: w === 768 ? 'reduce' : 'no-preference' })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('response', (r) => r.status() >= 400 && r.url().startsWith(BASE) && errors.push(`${r.status()} ${r.url()}`))
  for (const { path } of getRoutes()) {
    errors.length = 0
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    // force lazy images to load so broken product photos are caught too
    await page.evaluate(() => Promise.all([...document.images].map((img) => { img.loading = 'eager'; return img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 4000) }) })))
    const info = await page.evaluate(() => ({
      brokenImgs: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      h1: document.querySelector('h1')?.textContent?.trim() || document.querySelector('h1')?.getAttribute('aria-label'),
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.getAttribute('content'),
      canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      notFound: /isn’t on the label/.test(document.body.innerText),
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
      emptyButtons: [...document.querySelectorAll('button')].filter((b) => !b.textContent.trim() && !b.getAttribute('aria-label')).length,
      imgsNoAlt: [...document.querySelectorAll('img:not([alt])')].length,
    }))
    info.links.forEach((l) => l.startsWith('/') && linkSet.add(l.split('#')[0]))
    const pass = !!info.h1 && !!info.desc && !!info.canonical && info.overflow <= 0 && !info.notFound && errors.length === 0 && info.emptyButtons === 0 && info.imgsNoAlt === 0 && info.brokenImgs.length === 0
    ok(`[${w}px] ${path}`, pass, pass ? '' : JSON.stringify({ ...info, links: undefined, errors }))
  }
  await ctx.close()
}

// 2. every internal link resolves to a real page
{
  const page = await browser.newPage()
  for (const l of linkSet) {
    await page.goto(BASE + l, { waitUntil: 'networkidle' })
    await page.waitForTimeout(300)
    const nf = await page.evaluate(() => /isn’t on the label/.test(document.body.innerText))
    ok(`link ${l}`, !nf)
  }
  // legacy redirects
  for (const [from, to] of [['/products', '/collection'], ['/our-story', '/story'], ['/faq-policies', '/faq'], ['/contact-us', '/contact'], ['/learn/truth-be-told/how-to-choose-protein-powder-in-india', '/journal/how-to-choose-protein-powder-in-india']]) {
    await page.goto(BASE + from, { waitUntil: 'networkidle' })
    ok(`redirect ${from}`, new URL(page.url()).pathname === to, page.url())
  }
  await page.close()
}

// 3. interactions
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  const page = await ctx.newPage()
  // contact form validation + submit fallback
  await page.goto(BASE + '/contact?topic=order&product=protein-oats', { waitUntil: 'networkidle' })
  ok('contact preselects product', (await page.locator('#f-product').inputValue()) === 'protein-oats')
  await page.getByRole('button', { name: /send enquiry/i }).click()
  const errCount = await page.locator('[id^="e-"]').count()
  ok('contact shows validation errors', errCount >= 3, `${errCount} errors`)
  ok('contact focuses first invalid field', (await page.evaluate(() => document.activeElement?.id)) === 'f-name')
  await page.fill('#f-name', 'Test Person')
  await page.fill('#f-email', 'test@example.com')
  await page.fill('#f-phone', '9876543210')
  await page.fill('#f-message', 'Two packs of protein oats please.')
  let mailto = ''
  await page.exposeFunction('__captureMailto', (u) => (mailto = u))
  await page.evaluate(() => {
    const desc = Object.getOwnPropertyDescriptor(window.Location.prototype, 'href')
    // capture the mailto hand-off instead of leaving the page
    Object.defineProperty(window.location, 'href', { configurable: true, set: (u) => (u.startsWith('mailto:') ? window.__captureMailto(u) : desc.set.call(window.location, u)), get: () => desc.get.call(window.location) })
  }).catch(() => {})
  await page.getByRole('button', { name: /send enquiry/i }).click()
  await page.waitForTimeout(600)
  const doneText = await page.locator('[role=status]').first().textContent().catch(() => '')
  ok('contact submits (email hand-off or API)', /email app|reached/i.test(doneText || '') , (doneText || '').slice(0, 80) + (mailto ? ` | ${mailto.slice(0, 60)}` : ''))

  // newsletter validation
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.fill('#nl-email', 'not-an-email')
  await page.locator('#nl-email').press('Enter')
  ok('newsletter rejects invalid email', /valid email/i.test((await page.locator('#nl-msg').textContent()) || ''))

  // accordion
  await page.goto(BASE + '/faq', { waitUntil: 'networkidle' })
  const btn = page.getByRole('button', { name: /minimum order value/i })
  await btn.click()
  ok('FAQ accordion expands', (await btn.getAttribute('aria-expanded')) === 'true')
  ok('FAQ answer shows ₹400', await page.getByText('₹400', { exact: false }).first().isVisible())

  // ingredient tabs keyboard
  await page.goto(BASE + '/ingredients', { waitUntil: 'networkidle' })
  await page.getByRole('tab', { name: /certified oats/i }).focus()
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(900)
  ok('ingredient tabs: arrow key moves selection', (await page.getByRole('tab', { name: /plant-based protein/i }).getAttribute('aria-selected')) === 'true')
  ok('ingredient panel shows verified benefit', await page.getByText('Pea + rice protein isolate').first().isVisible())

  // collection filter
  await page.goto(BASE + '/collection', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /^Spreads/ }).click()
  await page.waitForTimeout(400)
  ok('collection filter works', (await page.locator('main ul li h2').count()) === 1)
  await ctx.close()

  // mobile menu
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const mp = await m.newPage()
  await mp.goto(BASE + '/', { waitUntil: 'networkidle' })
  await mp.getByRole('button', { name: 'Open menu' }).click()
  await mp.waitForTimeout(900)
  ok('mobile menu opens', await mp.getByRole('dialog', { name: 'Menu' }).isVisible())
  await mp.keyboard.press('Escape')
  await mp.waitForTimeout(1800)
  ok('mobile menu closes on Escape', !(await mp.getByRole('dialog', { name: 'Menu' }).isVisible().catch(() => false)))
  await mp.getByRole('button', { name: 'Open menu' }).click()
  await mp.waitForTimeout(900)
  await mp.getByRole('dialog').getByRole('link', { name: /Journal/ }).click()
  await mp.waitForTimeout(1200)
  ok('mobile menu link navigates', new URL(mp.url()).pathname === '/journal')
  await m.close()
}

// 4. SEO files
{
  const page = await browser.newPage()
  const sm = await page.goto(BASE + '/sitemap.xml')
  const body = await sm.text()
  ok('sitemap.xml lists all routes', getRoutes().every((r) => body.includes(r.path === '/' ? '/</loc>' : `${r.path}</loc>`)))
  const rb = await (await page.goto(BASE + '/robots.txt')).text()
  ok('robots.txt references sitemap', /Sitemap:/.test(rb))
  await page.close()
}

await browser.close()
const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
