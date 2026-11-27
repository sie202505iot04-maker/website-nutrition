import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { articles } from '@/data/content'
import { formatDate } from '@/lib/motion'
import { siteConfig } from '@/config/site'
import { Split } from '@/components/ui/Split'
import { Cta } from '@/components/ui/Cta'
import NotFound from './NotFound'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const a = articles.find((x) => x.slug === slug)
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref, [slug])
  if (!a) return <NotFound />
  const others = articles.filter((x) => x.slug !== a.slug)
  return (
    <div ref={ref}>
      <Seo
        title={a.title}
        path={`/journal/${a.slug}`}
        type="article"
        description={a.dek}
        jsonLd={[
          { '@type': 'Article', headline: a.title, description: a.dek, datePublished: a.date, author: { '@type': 'Organization', name: 'Nowa' }, publisher: { '@type': 'Organization', name: siteConfig.legalName }, mainEntityOfPage: `${siteConfig.url}/journal/${a.slug}` },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/journal' }, { name: a.title, path: `/journal/${a.slug}` }]),
        ]}
      />
      <article>
        <header className="bg-ink pb-20 pt-36 text-bone grain md:pb-28 md:pt-48">
          <div className="frame relative">
            <nav aria-label="Breadcrumb" className="mb-10 text-xs text-bone/50">
              <Link to="/journal" className="link-underline">← Journal</Link>
            </nav>
            <p className="eyebrow text-honey" data-fade="">{a.category} · {a.readMinutes} min read</p>
            <Split as="h1" className="display-lg mt-6 max-w-[18ch]" text={a.title} />
            <p className="lede mt-8 max-w-2xl text-bone/65" data-fade="0.1">{a.dek}</p>
            <p className="mt-10 text-xs uppercase tracking-[0.18em] text-bone/40" data-fade="0.2">By Nowa · <time dateTime={a.date}>{formatDate(a.date)}</time></p>
          </div>
        </header>
        <div className="bg-paper py-20 md:py-28">
          <div className="frame grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <p className="eyebrow text-jaggery lg:sticky lg:top-28">In this article</p>
            </aside>
            <div className="lg:col-span-7">
              <ol className="border-t border-ink/10" data-stagger="">
                {a.outline.map((o, i) => (
                  <li key={o} className="flex gap-6 border-b border-ink/10 py-5 text-lg md:text-xl">
                    <span className="mt-1 font-mono text-xs text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-12 rounded-[2px] bg-bone p-6 md:p-8" data-fade="">
                <p className="font-display text-2xl" style={{ fontWeight: 350 }}>The full article is on its way to the new journal.</p>
                <p className="mt-3 text-ink/65">We are moving Nowa’s articles across with care. Until then, the team is happy to answer questions on this topic directly.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Cta to={`/contact?topic=product`}>Ask the team</Cta>
                  <Cta to="/collection" variant="ghost">Shop Nowa</Cta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
      {others.length > 0 && (
        <section className="bg-bone py-20 md:py-28" aria-labelledby="more">
          <div className="frame">
            <h2 id="more" className="eyebrow text-jaggery">More from Nowa</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/journal/${o.slug}`} className="group block border-t border-ink/15 pt-6">
                    <h3 className="font-display text-3xl transition-colors group-hover:text-jaggery" style={{ fontWeight: 340 }}>{o.title}</h3>
                    <p className="mt-3 text-ink/60">{o.dek}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
