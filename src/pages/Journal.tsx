import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { articles } from '@/data/content'
import { formatDate } from '@/lib/motion'

const cats = ['All', 'Protein', 'Nutrition', 'Fitness'] as const

export default function JournalPage() {
  const ref = useRef<HTMLDivElement>(null)
  const [cat, setCat] = useState<(typeof cats)[number]>('All')
  const list = cat === 'All' ? articles : articles.filter((a) => a.category === cat)
  useScrollFx(ref, [cat])
  const [feature, ...rest] = list
  return (
    <div ref={ref}>
      <Seo title="Journal" path="/journal" description="Straightforward thinking on protein, nutrition and fitness from Nowa. No fear, no food myths, just better information." jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/journal' }])} />
      <PageHero eyebrow="Nowa journal" title="Eat smarter. | *Know* better." crumbs={[{ to: '/journal', label: 'Journal' }]} intro="Clear thinking on protein, nutrition, fitness and everything that helps you choose better, without overcomplicating food." />
      <section className="bg-paper pb-28 md:pb-40" aria-label="Articles">
        <div className="frame">
          <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {cats.map((c) => {
              const n = c === 'All' ? articles.length : articles.filter((a) => a.category === c).length
              return (
                <button key={c} type="button" aria-pressed={cat === c} disabled={n === 0} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-sm transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-35 ${cat === c ? 'bg-ink text-bone' : 'ring-1 ring-inset ring-ink/15 hover:ring-ink/50'}`}>
                  {c} <span className="ml-1 font-mono text-[0.65rem] opacity-50">{n}</span>
                </button>
              )
            })}
          </div>
          {feature && (
            <Link to={`/journal/${feature.slug}`} className="group relative grid overflow-hidden bg-ink text-bone md:grid-cols-2" data-fade="">
              <div aria-hidden="true" className="relative min-h-[280px] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_30%_40%,rgba(217,154,91,.55),transparent_65%),radial-gradient(60%_60%_at_80%_90%,rgba(164,175,150,.35),transparent_65%)] transition-transform duration-[1.6s] ease-silk group-hover:scale-110" />
                <span className="absolute bottom-6 left-6 font-display text-[9rem] leading-none text-bone/10">01</span>
              </div>
              <div className="flex flex-col justify-end p-8 md:p-14">
                <p className="eyebrow text-honey">Featured · {feature.category} · {feature.readMinutes} min read</p>
                <h2 className="mt-6 font-display text-4xl leading-tight md:text-5xl" style={{ fontWeight: 330 }}>{feature.title}</h2>
                <p className="mt-5 text-bone/60">{feature.dek}</p>
                <p className="mt-8 text-xs uppercase tracking-[0.18em] text-bone/40">Nowa · <time dateTime={feature.date}>{formatDate(feature.date)}</time></p>
              </div>
            </Link>
          )}
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((a) => (
              <li key={a.slug} data-fade="">
                <Link to={`/journal/${a.slug}`} className="group block border-t border-ink/15 pt-8">
                  <p className="eyebrow text-ink/50">{a.category} · {a.readMinutes} min read</p>
                  <h2 className="mt-4 font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-jaggery md:text-4xl" style={{ fontWeight: 340 }}>{a.title}</h2>
                  <p className="mt-4 text-ink/60">{a.dek}</p>
                  <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/40"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-28 grid gap-6 border-t border-ink/10 pt-12 md:grid-cols-12" data-fade="">
            <p className="font-display text-4xl md:col-span-6 md:text-5xl" style={{ fontWeight: 330 }}>No fear. No food myths. <em className="text-jaggery">Just better information.</em></p>
            <p className="text-ink/60 md:col-span-5 md:col-start-8">Understanding what you eat shouldn’t require a nutrition degree. We break things down so you can make decisions that genuinely make sense.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
