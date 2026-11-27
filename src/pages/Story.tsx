import { useRef } from 'react'
import { Seo, breadcrumbLd, organizationLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { storyChapters, differentiators } from '@/data/content'
import { siteConfig } from '@/config/site'
import { Split } from '@/components/ui/Split'
import { Cta } from '@/components/ui/Cta'
import { ProductVisual } from '@/components/product/ProductVisual'
import { getProduct } from '@/data/products'

export default function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref)
  return (
    <div ref={ref}>
      <Seo title="Our Story" path="/story" description="Nowa began as a simple promise: protein products that feel premium, taste intentional and fit naturally into real lives, with every ingredient declared." jsonLd={[organizationLd(), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Our Story', path: '/story' }])]} />
      <PageHero dark eyebrow="Our story" title="Crafted for disciplined routines and *elevated* daily rituals." crumbs={[{ to: '/story', label: 'Our Story' }]}>
        <div className="mt-16 grid gap-10 border-t border-bone/10 pt-10 md:grid-cols-12">
          <p className="lede text-bone/70 md:col-span-6" data-fade="">
            Nowa began with a simple promise: make protein products that feel premium, taste intentional and fit naturally into real lives, without the noise.
          </p>
          <dl className="grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8" data-stagger="">
            {siteConfig.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-6xl text-honey md:text-7xl" style={{ fontWeight: 300 }}>{s.value}</dd>
                <dd className="eyebrow mt-2 text-bone/50">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageHero>

      <section className="bg-paper py-28 md:py-40" aria-labelledby="why">
        <div className="frame grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-jaggery" data-fade="">Why Nowa exists</p>
            <Split as="h2" id="why" className="display-md mt-6" text="Tired of claims. | *Obsessed* with labels." />
            <div className="mt-8 space-y-5 text-ink/70 lede" data-fade="0.1">
              <p>Every product on the shelf claimed to be revolutionary or game-changing, but the ingredient lists told a different story. “Healthy” wasn’t always healthy, and “high protein” wasn’t always high quality.</p>
              <p>Nowa was built for people who care about what goes into their body: clear formulas, recognisable ingredients and nothing hidden.</p>
            </div>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-bone" data-mask="right">
              <div data-mask-inner="" className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(60%_60%_at_50%_55%,rgba(181,115,58,.3),transparent_70%)]">
                <ProductVisual product={getProduct('clean-peanut-butter')!} className="h-[72%] w-[70%]" />
              </div>
              <span className="absolute bottom-4 left-4 text-[0.6rem] uppercase tracking-[0.18em] text-ink/45">Illustrative render</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bone py-28 md:py-40">
        <div className="frame">
          <blockquote className="mx-auto max-w-5xl text-center" data-fade="">
            <p className="font-display text-[clamp(2rem,5vw,4.5rem)] italic leading-[1.05]" style={{ fontWeight: 300 }}>
              “Performance should feel luxurious when the details are done right.”
            </p>
            <footer className="eyebrow mt-8 text-ink/50">The Nowa philosophy</footer>
          </blockquote>
        </div>
      </section>

      <section className="bg-paper py-28 md:py-40" aria-labelledby="chapters">
        <div className="frame">
          <h2 id="chapters" className="eyebrow text-jaggery">What guides us</h2>
          <ol className="mt-12 border-t border-ink/10">
            {storyChapters.map((c, i) => (
              <li key={c.title} className="grid gap-4 border-b border-ink/10 py-10 md:grid-cols-12 md:py-14" data-fade="">
                <span className="font-mono text-xs text-ink/40 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-4xl md:col-span-5 md:text-5xl" style={{ fontWeight: 330 }}>{c.title}</h3>
                <p className="text-lg text-ink/65 md:col-span-5 md:col-start-8">{c.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-20 grid gap-8 md:grid-cols-2" data-stagger="">
            {differentiators.map((d) => (
              <p key={d} className="flex items-center gap-4 text-xl"><span className="h-2 w-2 rounded-full bg-jaggery" />{d}</p>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap gap-3" data-fade="">
            <Cta to="/collection">See the collection</Cta>
            <Cta to="/ingredients" variant="ghost">Our ingredients</Cta>
          </div>
        </div>
      </section>
    </div>
  )
}
