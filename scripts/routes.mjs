import { readFileSync } from 'node:fs'

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const slugs = (src, after) => [...src.slice(src.indexOf(after)).matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1])

export function getRoutes() {
  const products = read('src/data/products.ts')
  const content = read('src/data/content.ts')
  const policySlugs = slugs(content.slice(0, content.indexOf('export const storyChapters')), 'export const policies')
  const articleSlugs = slugs(content, 'export const articles')
  return [
    { path: '/', priority: 1.0 },
    { path: '/collection', priority: 0.9 },
    ...slugs(products, 'export const products').map((s) => ({ path: `/collection/${s}`, priority: 0.8 })),
    { path: '/ingredients', priority: 0.7 },
    { path: '/story', priority: 0.7 },
    { path: '/journal', priority: 0.6 },
    ...articleSlugs.map((s) => ({ path: `/journal/${s}`, priority: 0.5 })),
    { path: '/faq', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    ...policySlugs.map((s) => ({ path: `/policies/${s}`, priority: 0.3 })),
  ]
}
