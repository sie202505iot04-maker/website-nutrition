import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { products } from '@/data/products'
import { ProductVisual } from '@/components/product/ProductVisual'
import { Split } from '@/components/ui/Split'
import { Cta } from '@/components/ui/Cta'

export function Collection() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const featured = products.filter((p) => p.featured)
  const more = products.filter((p) => !p.featured)

  useLayoutEffect(() => {
    const el = section.current, tr = track.current
    if (!el || !tr || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const dist = () => tr.scrollWidth - window.innerWidth
      gsap.to(tr, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: el.querySelector('.pin-area'), start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.utils.toArray<HTMLElement>('.cl-visual', el).forEach((v) => {
        gsap.fromTo(v, { rotate: -6 }, { rotate: 6, ease: 'none', scrollTrigger: { trigger: el.querySelector('.pin-area'), start: 'top top', end: () => `+=${dist()}`, scrub: true } })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="relative bg-paper" aria-labelledby="collection-title" id="collection">
      <div className="frame pb-14 pt-28 md:pt-40">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow text-jaggery md:col-span-3" data-fade="">The collection</p>
          <div className="md:col-span-9">
            <Split as="h2" id="collection-title" className="display-lg" text="Premium nutrition. | *Real* results." />
            <p className="lede mt-6 max-w-xl text-ink/65" data-fade="0.1">Every product made with care, every ingredient there for a reason, every serving built to deliver.</p>
          </div>
        </div>
      </div>

      <div className="pin-area overflow-hidden lg:h-[100svh]">
        <div ref={track} className="flex flex-col gap-6 px-[var(--gutter)] pb-10 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:pb-0">
          {featured.map((p, i) => (
            <Link
              key={p.slug}
              to={`/collection/${p.slug}`}
              className="group relative grid shrink-0 overflow-hidden rounded-[2px] lg:h-[78svh] lg:w-[min(1080px,78vw)] lg:grid-cols-2"
              style={{ backgroundColor: i % 2 ? '#E9E2D6' : '#F3EEE6' }}
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden lg:aspect-auto" style={{ background: `radial-gradient(70% 60% at 50% 55%, ${p.visual.tone}55, transparent 70%)` }}>
                <ProductVisual product={p} className="cl-visual h-[80%] w-[70%] transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.06]" />
                <span className="absolute left-5 top-5 font-mono text-xs text-ink/40">0{i + 1} / 0{featured.length}</span>
                <span className="absolute bottom-4 left-5 text-[0.6rem] uppercase tracking-[0.18em] text-ink/40">{p.image ? 'Product photograph' : 'Illustrative render'}</span>
              </div>
              <div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:p-14">
                <div>
                  <p className="eyebrow text-ink/45">{p.category}</p>
                  <h3 className="mt-4 font-display text-4xl md:text-6xl" style={{ fontWeight: 340 }}>{p.name}</h3>
                  <p className="mt-5 max-w-sm text-lg text-ink/70">{p.sourceDescription ?? p.sourceTagline}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-2">
                    {p.highlight.map((h) => <span key={h} className="chip border-ink/20">{h}</span>)}
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-ink/10 pt-6 text-sm text-ink/70">
                    {p.features.map((f) => <li key={f} className="flex items-center gap-3"><span className="h-1 w-1 rounded-full bg-jaggery" />{f}</li>)}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
                    <span className="link-underline group-hover:[background-size:100%_1px]">Discover {p.name}</span>
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"><path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
          <div className="flex shrink-0 flex-col justify-center gap-6 py-10 lg:w-[34vw] lg:py-0 lg:pr-[var(--gutter)]">
            <p className="eyebrow text-ink/45">Also in the range</p>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link to={`/collection/${p.slug}`} className="group flex items-center justify-between gap-4 py-5">
                    <span className="font-display text-2xl md:text-3xl" style={{ fontWeight: 360 }}>{p.name}</span>
                    <span className="text-sm text-ink/50 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Cta to="/collection" className="self-start">View the full collection</Cta>
          </div>
        </div>
      </div>
    </section>
  )
}
