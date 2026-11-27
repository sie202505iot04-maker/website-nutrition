import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ingredients, type Ingredient } from '@/data/content'
import { LazyScene } from '@/components/three/LazyScene'
import { Split } from '@/components/ui/Split'
import { Link } from 'react-router-dom'

export function IngredientLab({ heading = true }: { heading?: boolean }) {
  const [active, setActive] = useState<Ingredient['id']>('oats')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = ingredients.find((i) => i.id === active)!
  const idx = ingredients.findIndex((i) => i.id === active)

  const onKey = (e: KeyboardEvent) => {
    let n = idx
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (idx + 1) % ingredients.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (idx - 1 + ingredients.length) % ingredients.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = ingredients.length - 1
    else return
    e.preventDefault()
    setActive(ingredients[n].id)
    tabs.current[n]?.focus()
  }

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-bone grain md:py-36" aria-labelledby="lab-title" id="ingredient-lab">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-[background] duration-1000" style={{ background: `radial-gradient(50% 50% at 70% 50%, ${current.glow}30, transparent 70%)` }} />
      <div className="frame relative">
        {heading && (
          <div className="grid gap-8 md:grid-cols-12">
            <p className="eyebrow text-honey md:col-span-3" data-fade="">Full transparency</p>
            <div className="md:col-span-9">
              <Split as="h2" id="lab-title" className="display-lg" text="Know your *ingredients.*" />
              <p className="lede mt-6 max-w-xl text-bone/60" data-fade="0.1">Choose an ingredient to see what it brings to the bowl, the jar and the bar.</p>
            </div>
          </div>
        )}
        {!heading && <h2 id="lab-title" className="sr-only">Ingredient explorer</h2>}

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Ingredients" aria-orientation="vertical" className="border-t border-bone/10" onKeyDown={onKey}>
              {ingredients.map((ing, i) => {
                const on = ing.id === active
                return (
                  <button
                    key={ing.id}
                    ref={(el) => (tabs.current[i] = el)}
                    role="tab"
                    id={`tab-${ing.id}`}
                    aria-selected={on}
                    aria-controls="lab-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(ing.id)}
                    className="group flex w-full items-center gap-5 border-b border-bone/10 py-5 text-left"
                  >
                    <span className="h-3 w-3 shrink-0 rounded-full transition-transform duration-500" style={{ background: ing.color, transform: on ? 'scale(1.4)' : 'scale(.7)' }} />
                    <span className={`font-display text-2xl transition-all duration-500 md:text-4xl ${on ? 'translate-x-1 text-bone' : 'text-bone/40 group-hover:text-bone/70'}`} style={{ fontWeight: 330 }}>{ing.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <LazyScene
              kind="ingredient"
              className="aspect-square w-full md:aspect-[4/3]"
              props={{ active }}
              fallback={<div className="absolute inset-0 flex items-center justify-center"><div className="h-2/3 w-2/3 rounded-full blur-3xl" style={{ background: current.color, opacity: 0.35 }} /></div>}
            />
            <div id="lab-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="relative -mt-10 md:absolute md:bottom-4 md:left-0 md:mt-0 md:max-w-sm">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="rounded-[2px] border border-bone/10 bg-ink/70 p-6 backdrop-blur-md">
                  <p className="text-bone/80">{current.summary}</p>
                  <p className="eyebrow mt-6 text-honey">Benefits</p>
                  <ul className="mt-3 space-y-2 text-sm text-bone/70">
                    {current.benefits.map((b) => <li key={b} className="flex items-center gap-3"><span className="h-1 w-1 rounded-full bg-honey" />{b}</li>)}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        {heading && <Link to="/ingredients" className="link-underline mt-14 inline-block text-sm font-semibold text-bone" data-fade="">Explore every ingredient</Link>}
      </div>
    </section>
  )
}
