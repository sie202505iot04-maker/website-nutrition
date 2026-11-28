// Writes sitemap.xml, robots.txt and host fallbacks into dist/.
import { writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { getRoutes } from './routes.mjs'

const site = (process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || 'https://www.nowa-pro.com').replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
const routes = getRoutes()

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${site}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
if (existsSync('dist/index.html')) copyFileSync('dist/index.html', 'dist/404.html')
console.log(`postbuild: sitemap with ${routes.length} URLs, robots.txt, 404.html`)
