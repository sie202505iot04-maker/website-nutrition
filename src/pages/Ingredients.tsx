import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { IngredientLab } from '@/components/home/IngredientLab'
import { ingredients, neverList } from '@/data/content'
import { products } from '@/data/products'
import { Split } from '@/components/ui/Split'

export default function IngredientsPage() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref)
  return (
    <div ref={ref}>
      <Seo
        title="Ingredients"
        path="/ingredients"
        description="Certified oats, a pea and rice plant protein blend, raw organic honey and roasted almonds: the ingredients Nowa builds on, and what we never use."
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Ingredients', path: '/ingredients' }])}
      />
      <PageHero dark eyebrow="Full transparency" title="Know your | *ingredients.*" crumbs={[{ to: '/ingredients', label: 'Ingredients' }]} intro="Every ingredient listed, sourced and explained. Here are the four Nowa puts in the spotlight, and the things that never make it into the pack." />
      <IngredientLab heading={false} />

      <section className="bg-paper py-28 md:py-36" aria-labelledby="ing-index">
        <div className="frame">
          <h2 id="ing-index" className="eyebrow text-jaggery">Ingredient index</h2>
          <div className="mt-12 grid gap-px bg-ink/10 md:grid-cols-2" data-stagger="">
            {ingredients.map((ing, i) => {
              const usedIn = products.filter((p) => p.ingredientIds.includes(ing.id))
              return (
                <article key={ing.id} className="bg-paper p-8 md:p-12">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                    <span className="h-4 w-4 rounded-full" style={{ background: ing.color }} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-display text-4xl" style={{ fontWeight: 330 }}>{ing.name}</h3>
                  <p className="mt-3 text-lg text-ink/65">{ing.summary}</p>
                  <ul className="mt-8 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                    {ing.benefits.map((b) => <li key={b} className="border-t border-ink/10 pt-2">{b}</li>)}
                  </ul>
                  {usedIn.length > 0 && (
                    <p className="mt-8 text-sm text-ink/55">
                      Named in:{' '}
                      {usedIn.map((p, j) => (
                        <span key={p.slug}>{j > 0 && ', '}<Link className="link-underline text-ink" to={`/collection/${p.slug}`}>{p.name}</Link></span>
                      ))}
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-bone py-28 md:py-36" aria-labelledby="never-2">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <Split as="h2" id="never-2" className="display-md lg:col-span-4" text="Never in *the* pack." />
          <ul className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-8" data-stagger="">
            {neverList.map((n) => (
              <li key={n.name} className="bg-bone p-6">
                <p className="font-display text-2xl line-through decoration-jaggery decoration-2" style={{ fontWeight: 340 }}><span className="sr-only">No </span>{n.name}</p>
                <p className="mt-2 text-sm text-ink/55">{n.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
