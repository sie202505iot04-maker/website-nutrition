import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { Accordion } from '@/components/ui/Accordion'
import { faqs, policies } from '@/data/content'
import { Cta } from '@/components/ui/Cta'

export default function FaqPage() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref)
  return (
    <div ref={ref}>
      <Seo
        title="FAQ & Policies"
        path="/faq"
        description="Answers on vegan suitability, contaminant testing, returns, storage, shipping, allergens, minimum order value and Cash on Delivery at Nowa."
        jsonLd={[
          { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]),
        ]}
      />
      <PageHero eyebrow="FAQ & policies" title="Clear answers, | *upfront.*" crumbs={[{ to: '/faq', label: 'FAQ' }]} intro="Everything about our products, testing, orders and delivery in one place." />
      <section className="bg-paper pb-24 md:pb-32" aria-labelledby="q">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <h2 id="q" className="eyebrow text-jaggery lg:col-span-3">Frequently asked</h2>
          <div className="lg:col-span-9" data-fade=""><Accordion items={faqs} /></div>
        </div>
      </section>
      <section className="bg-ink py-24 text-bone grain md:py-32" aria-labelledby="pol" id="policies">
        <div className="frame relative">
          <h2 id="pol" className="display-md">Our commitments</h2>
          <ul className="mt-14 grid gap-px bg-bone/10 md:grid-cols-3" data-stagger="">
            {policies.slice(0, 3).map((p) => (
              <li key={p.slug} className="bg-ink">
                <Link to={`/policies/${p.slug}`} className="group flex h-full flex-col justify-between gap-10 p-8 md:p-10">
                  <div>
                    <p className="eyebrow text-honey">Policy</p>
                    <h3 className="mt-5 font-display text-3xl" style={{ fontWeight: 340 }}>{p.title}</h3>
                    <p className="mt-4 text-bone/60">{p.summary}</p>
                  </div>
                  <span className="text-sm font-semibold"><span className="link-underline group-hover:[background-size:100%_1px]">Read policy</span> →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-bone py-24" aria-labelledby="more-q">
        <div className="frame flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 id="more-q" className="display-md">Didn’t find your answer?</h2>
          <Cta to="/contact">Contact our team</Cta>
        </div>
      </section>
    </div>
  )
}
