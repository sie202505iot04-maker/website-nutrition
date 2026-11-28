import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { getProduct, relatedProducts, rangeFacts } from '@/data/products'
import { ingredients } from '@/data/content'
import { ProductVisual } from '@/components/product/ProductVisual'
import { Cta } from '@/components/ui/Cta'
import { Split } from '@/components/ui/Split'
import { siteConfig } from '@/config/site'
import NotFound from './NotFound'

const PENDING = 'Not yet published'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const p = getProduct(slug)
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref, [slug])
  if (!p) return <NotFound />

  const protein = p.highlight.find((h) => /protein/i.test(h)) ?? null
  const spotlight = ingredients.filter((i) => p.ingredientIds.includes(i.id))
  const related = relatedProducts(p)
  const enquire = `/contact?topic=order&product=${p.slug}`
  const desc = [p.sourceDescription ?? p.sourceTagline, p.highlight.join(', ')].filter(Boolean).join('. ') || `${p.name} from Nowa.`

  const specs: [string, string | null][] = [
    ['Category', p.category],
    ['Protein', protein],
    ['Flavour', p.flavour],
    ['Key claims', p.highlight.filter((h) => h !== protein).join(', ') || null],
    ['Net weight', p.packSizes],
    ['Variants', p.variants],
    ['Price', p.price],
    ['Nutrition per serving', p.nutrition],
    ['Shelf life', 'Up to 12 months from production date (range-wide)'],
  ]

  return (
    <div ref={ref}>
      <Seo
        title={p.name}
        path={`/collection/${p.slug}`}
        type="product"
        image={p.image?.og ?? p.image?.src}
        description={`${desc} Every ingredient declared upfront.`}
        jsonLd={[
          { '@type': 'Product', name: p.name, description: p.lede, ...(p.image ? { image: `${siteConfig.url}${p.image.src}` } : {}), ...(p.packSizes ? { size: p.packSizes } : {}), brand: { '@type': 'Brand', name: 'Nowa' }, category: p.category, url: `${siteConfig.url}/collection/${p.slug}` },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Collection', path: '/collection' }, { name: p.name, path: `/collection/${p.slug}` }]),
        ]}
      />

      {/* hero */}
      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32">
        <div className="frame grid gap-12 pb-20 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          <div className="lg:col-span-7">
            <div className="relative aspect-square overflow-hidden bg-bone md:aspect-[5/4] lg:sticky lg:top-28" data-mask="up">
              <div data-mask-inner="" className="absolute inset-0">
                <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(55% 55% at 50% 58%, ${p.visual.tone}88, transparent 72%)` }} />
                <div className="absolute inset-[9%]" data-parallax="0.25">
                  <ProductVisual product={p} eager className="h-full w-full" />
                </div>
              </div>
              <p className="absolute bottom-4 left-4 text-[0.62rem] uppercase tracking-[0.18em] text-ink/45">{p.image ? 'Product photograph' : 'Illustrative render · product photography to follow'}</p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-ink/50">
                <li><Link to="/" className="link-underline">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/collection" className="link-underline">Collection</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{p.name}</li>
              </ol>
            </nav>
            <p className="eyebrow mt-10 text-jaggery" data-fade="">{p.category}</p>
            <Split as="h1" className="display-lg mt-5" text={p.name} />
            {(p.sourceDescription || p.sourceTagline) && <p className="mt-6 font-display text-2xl italic text-ink/70" style={{ fontWeight: 330 }} data-fade="0.05">{p.sourceDescription ?? p.sourceTagline}</p>}
            <p className="lede mt-6 text-ink/70" data-fade="0.1">{p.lede}</p>

            {p.highlight.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2" data-fade="0.15">
                {p.highlight.map((h) => <span key={h} className="chip border-ink/20 py-1.5 text-sm">{h}</span>)}
              </div>
            )}

            {p.features.length > 0 && (
              <ul className="mt-10 border-t border-ink/10" data-stagger="">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center justify-between border-b border-ink/10 py-4">
                    <span className="text-lg">{f}</span>
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-jaggery" />
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-10 rounded-[2px] bg-bone p-6" data-fade="0.2">
              <p className="text-sm text-ink/70">
                Online checkout isn’t available on this site yet. Send an enquiry and the team will confirm price, pack size and delivery to your pincode.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Cta to={enquire}>Enquire to order</Cta>
                <Cta to={`/contact?topic=product&product=${p.slug}`} variant="ghost">Ask a question</Cta>
              </div>
              <p className="mt-5 text-xs text-ink/50">Minimum order ₹{siteConfig.commerce.minimumOrder} · Cash on Delivery +₹{siteConfig.commerce.codFee} · Dispatch in {siteConfig.commerce.processing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* specifications */}
      <section className="bg-bone py-24 md:py-32" aria-labelledby="spec-title">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-jaggery" data-fade="">Specifications</p>
            <Split as="h2" id="spec-title" className="display-md mt-5" text="The *details.*" />
            <p className="mt-5 max-w-xs text-sm text-ink/60" data-fade="0.1">{p.source === 'pack' ? 'Read directly from the printed pack. ' : ''}We only list what Nowa has published. Anything marked “{PENDING}” will appear here as soon as it is confirmed.</p>
          </div>
          <dl className="border-t border-ink/10 lg:col-span-8" data-stagger="">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-12 gap-4 border-b border-ink/10 py-5">
                <dt className="col-span-5 text-sm uppercase tracking-[0.14em] text-ink/50 md:col-span-4">{k}</dt>
                <dd className={`col-span-7 md:col-span-8 ${v ? 'text-lg' : 'text-ink/40 italic'}`}>{v ?? PENDING}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ingredients */}
      <section className="bg-ink py-24 text-bone grain md:py-32" aria-labelledby="ing-title">
        <div className="frame relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-honey" data-fade="">Ingredients</p>
            <Split as="h2" id="ing-title" className="display-md mt-5" text="What’s *inside.*" />
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-[2px] border border-bone/10 p-6 md:p-8" data-fade="">
              <p className="eyebrow text-bone/50">Full ingredient list</p>
              <p className="mt-3 italic text-bone/50">{PENDING}. The complete, declared list will be shown here exactly as printed on the pack.</p>
              {p.namedComponents.length > 0 && (
                <>
                  <p className="eyebrow mt-8 text-bone/50">Named in the product description</p>
                  <div className="mt-3 flex flex-wrap gap-2">{p.namedComponents.map((c) => <span key={c} className="chip border-bone/20">{c}</span>)}</div>
                </>
              )}
            </div>
            {spotlight.length > 0 && (
              <div className="mt-6 grid gap-6 md:grid-cols-2" data-stagger="">
                {spotlight.map((s) => (
                  <div key={s.id} className="rounded-[2px] bg-ink-2 p-6 md:p-8">
                    <span className="block h-3 w-3 rounded-full" style={{ background: s.color }} />
                    <h3 className="mt-5 font-display text-2xl" style={{ fontWeight: 340 }}>{s.name}</h3>
                    <p className="mt-2 text-bone/60">{s.summary}</p>
                    <ul className="mt-5 space-y-1.5 text-sm text-bone/70">{s.benefits.map((b) => <li key={b}>— {b}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}
            <Link to="/ingredients" className="link-underline mt-8 inline-block text-sm font-semibold">Explore all ingredients</Link>
          </div>
        </div>
      </section>

      {/* care */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="care-title">
        <div className="frame">
          <h2 id="care-title" className="eyebrow text-jaggery">Using & storing</h2>
          <div className="mt-10 grid gap-px bg-ink/10 md:grid-cols-2 lg:grid-cols-4" data-stagger="">
            {[
              ['How to use', p.usage ?? `${PENDING}.`],
              ['Storage', `${rangeFacts.storage} ${rangeFacts.shelfLife}`],
              ['Allergens', rangeFacts.allergens],
              ['Testing', rangeFacts.testing],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper p-7">
                <h3 className="font-display text-2xl" style={{ fontWeight: 350 }}>{k}</h3>
                <p className={`mt-4 text-sm leading-relaxed ${v.startsWith(PENDING) ? 'italic text-ink/45' : 'text-ink/70'}`}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* related */}
      <section className="bg-bone py-24 md:py-32" aria-labelledby="rel-title">
        <div className="frame">
          <div className="flex items-end justify-between gap-6">
            <h2 id="rel-title" className="display-md">You may also like</h2>
            <Link to="/collection" className="link-underline shrink-0 text-sm font-semibold">All products</Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3" data-stagger="">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/collection/${r.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden bg-paper">
                    <ProductVisual product={r} className="absolute inset-[12%] transition-transform duration-[1.2s] ease-silk group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl" style={{ fontWeight: 350 }}>{r.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">{r.sourceDescription ?? r.sourceTagline ?? r.category}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* mobile sticky enquiry */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper/90 p-3 backdrop-blur-lg lg:hidden" style={{ paddingBottom: 'max(.75rem, env(safe-area-inset-bottom))' }}>
        <Link to={enquire} className="flex h-12 items-center justify-center rounded-full bg-ink text-sm font-semibold text-bone">Enquire about {p.name}</Link>
      </div>
    </div>
  )
}
