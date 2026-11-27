import { Link } from 'react-router-dom'
import { articles } from '@/data/content'
import { formatDate } from '@/lib/motion'
import { Split } from '@/components/ui/Split'

export function JournalTeaser() {
  return (
    <section className="bg-paper py-28 md:py-40" aria-labelledby="journal-title">
      <div className="frame">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-jaggery" data-fade="">The journal</p>
            <Split as="h2" id="journal-title" className="display-lg mt-6" text="Eat smarter. | *Know* better." />
          </div>
          <Link to="/journal" className="link-underline self-start text-sm font-semibold md:self-auto" data-fade="">All articles</Link>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2" data-stagger="">
          {articles.map((a, i) => (
            <Link key={a.slug} to={`/journal/${a.slug}`} className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-ink p-8 text-bone md:p-12">
              <div aria-hidden="true" className="absolute inset-0 opacity-60 transition-transform duration-[1.4s] ease-silk group-hover:scale-110" style={{ background: i ? 'radial-gradient(80% 60% at 80% 10%, rgba(164,175,150,.35), transparent 60%)' : 'radial-gradient(80% 60% at 20% 10%, rgba(217,154,91,.4), transparent 60%)' }} />
              <div className="relative flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-bone/55">
                <span>{a.category}</span><span className="h-1 w-1 rounded-full bg-honey" /><span>{a.readMinutes} min read</span>
              </div>
              <div className="relative">
                <h3 className="font-display text-3xl leading-tight md:text-[2.6rem]" style={{ fontWeight: 330 }}>{a.title}</h3>
                <p className="mt-5 max-w-md text-bone/60">{a.dek}</p>
                <p className="mt-8 text-xs uppercase tracking-[0.18em] text-bone/40"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
