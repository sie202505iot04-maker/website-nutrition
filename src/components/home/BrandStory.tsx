import { Link } from 'react-router-dom'
import { differentiators } from '@/data/content'
import { ProductVisual } from '@/components/product/ProductVisual'
import { getProduct } from '@/data/products'
import { Split } from '@/components/ui/Split'

export function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-bone py-28 md:py-40" aria-labelledby="story-title">
      <div className="frame grid items-center gap-16 lg:grid-cols-12">
        <div className="relative order-2 lg:order-1 lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-ink" data-mask="up">
            <div data-mask-inner="" className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_20%,rgba(217,154,91,.45),transparent_60%),radial-gradient(90%_60%_at_10%_100%,rgba(164,175,150,.35),transparent_60%)]" />
              <div className="absolute inset-x-[12%] bottom-[8%] top-[14%]" data-parallax="0.35">
                <ProductVisual product={getProduct('premium-muesli')!} className="h-full w-full" />
              </div>
            </div>
            <p className="absolute bottom-4 left-4 text-[0.65rem] uppercase tracking-[0.18em] text-bone/50">Illustrative render</p>
          </div>
          <div className="absolute -right-4 -top-10 hidden w-[42%] md:block lg:-right-16" data-parallax="-0.6">
            <div className="aspect-square rounded-full bg-paper p-6 shadow-[0_40px_80px_-30px_rgba(15,21,18,.35)]">
              <ProductVisual product={getProduct('protein-oats')!} className="h-full w-full" />
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <p className="eyebrow text-jaggery" data-fade="">Our mission</p>
          <Split as="h2" id="story-title" className="display-lg mt-6" text="Honest food. | *Honest* nutrition." />
          <div className="mt-10 space-y-5 text-ink/75 lede" data-fade="0.1">
            <p>Nowa started out of frustration with an industry where every product promised to be revolutionary while the ingredient list told another story.</p>
            <p>So we built Nowa for people who care about what goes into their body. No marketing noise, no hidden ingredients. Clean, premium nutrition that does what it says.</p>
          </div>
          <ol className="mt-12 border-t border-ink/10" data-stagger="">
            {differentiators.map((d, i) => (
              <li key={d} className="flex items-baseline gap-6 border-b border-ink/10 py-4">
                <span className="font-mono text-xs text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg">{d}</span>
              </li>
            ))}
          </ol>
          <Link to="/story" className="link-underline mt-10 inline-block text-sm font-semibold" data-fade="">Read the full story</Link>
        </div>
      </div>
    </section>
  )
}
