import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { products, type Product } from '@/data/products'
import { ProductVisual } from '@/components/product/ProductVisual'
import { siteConfig } from '@/config/site'

const countWord = (n: number) => ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][n] ?? String(n)
const cats = ['All', ...Array.from(new Set(products.map((p) => p.category)))] as const

export default function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  const [cat, setCat] = useState<(typeof cats)[number]>('All')
  const list = useMemo(() => (cat === 'All' ? products : products.filter((p) => p.category === cat)), [cat])
  useScrollFx(ref, [cat])
  return (
    <div ref={ref}>
      <Seo
        title="The Collection"
        path="/collection"
        description={`The full Nowa range: ${products.map((p) => p.name).join(', ').replace(/, ([^,]+)$/, ' and $1')}.`}
        jsonLd={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Collection', path: '/collection' }]),
          { '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteConfig.url}/collection/${p.slug}`, name: p.name })) },
        ]}
      />
      <PageHero
        eyebrow="The collection"
        title="Protein essentials, | *fully* declared."
        crumbs={[{ to: '/collection', label: 'Collection' }]}
        intro={`${countWord(products.length)} products, one rule: if it goes into the pack, it goes on the label. Choose a product to see everything we have published about it.`}
      />
      <section className="bg-paper pb-28 md:pb-40" aria-label="Products">
        <div className="frame">
          <div className="sticky top-[76px] z-20 -mx-[var(--gutter)] mb-12 flex gap-2 overflow-x-auto bg-paper/85 px-[var(--gutter)] py-4 backdrop-blur-md md:top-[84px]" role="group" aria-label="Filter by category">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-5 py-2 text-sm transition-colors duration-500 ${cat === c ? 'bg-ink text-bone' : 'ring-1 ring-inset ring-ink/15 hover:ring-ink/50'}`}>
                {c}
                <span className="ml-2 font-mono text-[0.65rem] opacity-50">{c === 'All' ? products.length : products.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
          <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
            {list.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
          </ul>
        </div>
      </section>
    </div>
  )
}

/** Editorial rhythm: alternating wide / narrow placements instead of a uniform grid. */
const spans = ['lg:col-span-7', 'lg:col-span-5 lg:mt-32', 'lg:col-span-5', 'lg:col-span-7 lg:-mt-20']

function Card({ p, i }: { p: Product; i: number }) {
  return (
    <li className={spans[i % 4]} data-fade="">
      <Link to={`/collection/${p.slug}`} className="group block">
        <div className="relative aspect-[5/4] overflow-hidden bg-bone">
          <div aria-hidden="true" className="absolute inset-0 transition-transform duration-[1.4s] ease-silk group-hover:scale-110" style={{ background: `radial-gradient(60% 60% at 50% 60%, ${p.visual.tone}66, transparent 70%)` }} />
          <ProductVisual product={p} className="absolute inset-[10%] transition-transform duration-[1.2s] ease-silk group-hover:-translate-y-2 group-hover:rotate-[-2deg]" />
          <span className="absolute left-4 top-4 eyebrow text-ink/45">{p.category}</span>
          {p.features.length === 0 && <span className="absolute right-4 top-4 rounded-full bg-paper/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/60">Details coming soon</span>}
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl" style={{ fontWeight: 350 }}>{p.name}</h2>
            <p className="mt-2 max-w-sm text-ink/60">{p.sourceDescription ?? p.sourceTagline ?? 'Part of the Nowa range.'}</p>
            {p.highlight.length > 0 && <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-jaggery">{p.highlight.join(' · ')}</p>}
          </div>
          <span aria-hidden="true" className="mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-inset ring-ink/15 transition-all duration-500 group-hover:bg-ink group-hover:text-bone">→</span>
        </div>
      </Link>
    </li>
  )
}
