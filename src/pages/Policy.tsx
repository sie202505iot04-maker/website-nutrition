import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { policies } from '@/data/content'
import { siteConfig } from '@/config/site'
import NotFound from './NotFound'

export default function PolicyPage() {
  const { slug = '' } = useParams()
  const p = policies.find((x) => x.slug === slug)
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref, [slug])
  if (!p) return <NotFound />
  return (
    <div ref={ref}>
      <Seo title={p.title} path={`/policies/${p.slug}`} description={p.summary} jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Policies', path: '/faq#policies' }, { name: p.title, path: `/policies/${p.slug}` }])} />
      <PageHero eyebrow="Policy" title={p.title} crumbs={[{ to: '/faq', label: 'FAQ & policies' }, { to: `/policies/${p.slug}`, label: p.title }]} intro={p.summary} />
      <section className="bg-paper pb-28 md:pb-36">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-4">
            {p.points.length > 0 && (
              <ul className="border-t border-ink/10" data-stagger="">
                {p.points.map((pt) => <li key={pt} className="border-b border-ink/10 py-5 text-lg">{pt}</li>)}
              </ul>
            )}
            {p.pending && (
              <div className="mt-10 rounded-[2px] bg-bone p-6 text-sm text-ink/65" data-fade="">
                The complete {p.title.toLowerCase()} from {siteConfig.legalName} will be published on this page. For anything not covered here, write to{' '}
                <a className="link-underline text-ink" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
              </div>
            )}
            <nav aria-label="Other policies" className="mt-14">
              <p className="eyebrow text-ink/50">Other policies</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {policies.filter((x) => x.slug !== p.slug).map((x) => (
                  <li key={x.slug}><Link to={`/policies/${x.slug}`} className="inline-block rounded-full px-4 py-2 text-sm ring-1 ring-inset ring-ink/15 hover:ring-ink/50">{x.title}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </div>
  )
}
