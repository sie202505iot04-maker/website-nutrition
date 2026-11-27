import { faqs } from '@/data/content'
import { Accordion } from '@/components/ui/Accordion'
import { Split } from '@/components/ui/Split'
import { Link } from 'react-router-dom'

export function FaqPreview() {
  return (
    <section className="bg-bone py-28 md:py-40" aria-labelledby="faq-title">
      <div className="frame grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-jaggery" data-fade="">Questions</p>
          <Split as="h2" id="faq-title" className="display-md mt-6" text="Clear answers, | *upfront.*" />
          <Link to="/faq" className="link-underline mt-8 inline-block text-sm font-semibold" data-fade="">See all questions & policies</Link>
        </div>
        <div className="lg:col-span-8" data-fade="">
          <Accordion items={faqs.slice(0, 5)} />
        </div>
      </div>
    </section>
  )
}
