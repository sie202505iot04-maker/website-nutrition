import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { LazyScene } from '@/components/three/LazyScene'
import { heroScroll, pointer } from '@/components/three/store'
import { Cta } from '@/components/ui/Cta'
import { ProductVisual } from '@/components/product/ProductVisual'
import { getProduct } from '@/data/products'

const facts = ['25g protein · Protein Oats', 'Cold-pressed · Clean Peanut Butter', 'No corn syrup · Protein Bars', 'Every batch third-party tested', 'No artificial sweeteners', 'Almonds, walnuts & real honey · Premium Muesli']

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    if (prefersReducedMotion()) return () => window.removeEventListener('pointermove', onMove)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: document.documentElement.classList.contains('is-loading') ? 1.1 : 0.1 })
      tl.from('.hero-word .split-inner', { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.06 })
        .from('.hero-fade', { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.1 }, '-=1')
        .from('.hero-stage', { autoAlpha: 0, scale: 0.94, duration: 2, ease: 'expo.out' }, 0.1)
      gsap.to(heroScroll, { progress: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-copy', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '70% top', scrub: true } })
    }, el)
    return () => {
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
      heroScroll.progress = 0
    }
  }, [])

  const oats = getProduct('protein-oats')!
  const pb = getProduct('clean-peanut-butter')!
  const bar = getProduct('protein-bars')!

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone grain" aria-labelledby="hero-title">
      {/* atmospheric light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(181,115,58,.28),transparent_60%)]" />
        <div className="absolute -left-[20%] bottom-[-30%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(164,175,150,.14),transparent_60%)]" />
      </div>

      <LazyScene
        kind="hero"
        className="hero-stage absolute inset-x-0 top-0 h-[47%] md:inset-0 md:h-auto"
        fallback={
          <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8%]">
            <div className="relative mt-12 h-[30vh] w-[78vw] max-w-[640px] md:mt-0 md:h-[62vh]">
              <ProductVisual product={oats} className="absolute left-0 top-[6%] h-[78%] w-[42%] -rotate-6" />
              <ProductVisual product={pb} className="absolute left-[28%] top-[14%] h-[80%] w-[44%]" />
              <ProductVisual product={bar} className="absolute right-0 top-0 h-[54%] w-[40%] rotate-12" />
            </div>
          </div>
        }
      />

      <div className="hero-copy frame relative z-10 flex flex-1 flex-col justify-end pb-28 pt-32 md:justify-center md:pb-24">
        <p className="hero-fade eyebrow text-honey">Nowa · Where health meets taste</p>
        <h1 id="hero-title" className="hero-word display-xl mt-6 max-w-[11ch]" aria-label="Good food, declared in full.">
          {['Good', 'food,'].map((w) => <span key={w}><span className="split-word" aria-hidden="true"><span className="split-inner">{w}</span></span>{' '}</span>)}
          <br />
          <span className="split-word" aria-hidden="true"><span className="split-inner italic text-honey" style={{ fontWeight: 300 }}>declared</span></span>{' '}
          <span className="split-word" aria-hidden="true"><span className="split-inner">in&nbsp;full.</span></span>
        </h1>
        <p className="hero-fade lede mt-8 max-w-md text-bone/70">
          A food brand built on transparency. Protein-forward oats, muesli, spreads and bars, with every ingredient listed proudly, upfront.
        </p>
        <div className="hero-fade mt-10 flex flex-wrap gap-3">
          <Cta to="/collection" variant="light">Explore the collection</Cta>
          <Cta to="/story" variant="ghost" className="text-bone hover:!bg-bone hover:!text-ink hover:!ring-bone">Why we exist</Cta>
        </div>
      </div>

      {/* fact ticker */}
      <div className="hero-fade relative z-10 border-t border-bone/10 py-4" aria-label="Verified product facts">
        <div className="flex w-max marquee gap-12 whitespace-nowrap text-[0.78rem] uppercase tracking-[0.2em] text-bone/55">
          {[...facts, ...facts].map((f, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= facts.length}>
              {f}<span className="h-1 w-1 rounded-full bg-honey" />
            </span>
          ))}
        </div>
      </div>

      <div className="hero-fade pointer-events-none absolute bottom-20 right-[var(--gutter)] z-10 hidden flex-col items-center gap-3 md:flex" aria-hidden="true">
        <span className="eyebrow rotate-180 text-bone/50 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-bone/15"><span className="scrollcue absolute inset-0 bg-honey" /></span>
      </div>
    </section>
  )
}
