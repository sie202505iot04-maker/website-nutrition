import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Split } from './Split'

interface Props { eyebrow: string; title: string; intro?: ReactNode; dark?: boolean; crumbs?: { to: string; label: string }[]; children?: ReactNode }

export function PageHero({ eyebrow, title, intro, dark = false, crumbs, children }: Props) {
  return (
    <section className={`relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48 ${dark ? 'bg-ink text-bone grain' : 'bg-paper'}`}>
      <div className="frame relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className={`flex flex-wrap items-center gap-2 text-xs ${dark ? 'text-bone/50' : 'text-ink/50'}`}>
              <li><Link to="/" className="link-underline">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.to} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? <span aria-current="page">{c.label}</span> : <Link to={c.to} className="link-underline">{c.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className={`eyebrow ${dark ? 'text-honey' : 'text-jaggery'}`} data-fade="">{eyebrow}</p>
        <Split as="h1" className="display-xl mt-6 max-w-[14ch]" text={title} />
        {intro && <div className={`lede mt-10 max-w-2xl ${dark ? 'text-bone/65' : 'text-ink/65'}`} data-fade="0.15">{intro}</div>}
        {children}
      </div>
    </section>
  )
}
