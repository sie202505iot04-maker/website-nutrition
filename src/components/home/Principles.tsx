import { useState } from 'react'
import { principles } from '@/data/content'
import { Split } from '@/components/ui/Split'

export function Principles() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <section className="relative bg-ink py-28 text-bone grain md:py-40" aria-labelledby="principles-title">
      <div className="frame relative">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow text-honey md:col-span-3" data-fade="">Why Nowa</p>
          <Split as="h2" id="principles-title" className="display-lg md:col-span-9" text="Built on principles, | *not* marketing." />
        </div>
        <ul className="mt-20 border-t border-bone/10" onMouseLeave={() => setHover(null)}>
          {principles.map((p, i) => (
            <li
              key={p.n}
              onMouseEnter={() => setHover(i)}
              className={`group grid grid-cols-12 items-baseline gap-4 border-b border-bone/10 py-7 transition-opacity duration-500 md:py-9 ${hover !== null && hover !== i ? 'md:opacity-35' : ''}`}
              data-fade=""
            >
              <span className="col-span-2 font-mono text-xs text-bone/40 md:col-span-1">{p.n}</span>
              <h3 className="col-span-10 font-display text-3xl transition-transform duration-700 ease-silk group-hover:translate-x-3 md:col-span-5 md:text-5xl" style={{ fontWeight: 330 }}>{p.title}</h3>
              <p className="col-span-10 col-start-3 text-bone/60 md:col-span-5 md:col-start-8 md:text-lg">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
