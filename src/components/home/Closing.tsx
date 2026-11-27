import { Link } from 'react-router-dom'
import { Split } from '@/components/ui/Split'
import { Cta } from '@/components/ui/Cta'

const topics = [
  { t: 'order', label: 'Place an order' },
  { t: 'product', label: 'Ask about a product' },
  { t: 'bulk', label: 'Bulk purchase' },
  { t: 'support', label: 'Order support' },
]

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-jaggery-deep py-28 text-paper md:py-44" aria-labelledby="closing-title">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[15%] -top-[30%] h-[80vmax] w-[80vmax] rounded-full border border-paper/15" data-parallax="0.4" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-[5%] -top-[10%] h-[50vmax] w-[50vmax] rounded-full border border-paper/10" data-parallax="-0.3" />
      <div className="frame relative">
        <Split as="h2" id="closing-title" className="display-xl" text="Eat better. | *Not* perfect." />
        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <p className="lede max-w-md text-paper/80 md:col-span-5" data-fade="">Start small. Start today. Your future self will thank you for the choice you make now.</p>
          <div className="md:col-span-6 md:col-start-7" data-fade="0.1">
            <p className="eyebrow text-paper/60">Talk to the team</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {topics.map((x) => (
                <Link key={x.t} to={`/contact?topic=${x.t}`} className="rounded-full border border-paper/30 px-5 py-2.5 text-sm transition-colors duration-500 hover:bg-paper hover:text-jaggery-deep">{x.label}</Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Cta to="/collection" variant="light">Explore the collection</Cta>
              <Cta to="/story" variant="text" className="text-paper">Learn more</Cta>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
