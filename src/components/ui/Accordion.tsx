import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Accordion({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <div className={`divide-y ${dark ? 'divide-bone/15 border-bone/15' : 'divide-ink/10 border-ink/10'} border-y`}>
      {items.map((it, i) => {
        const isOpen = open === i
        const id = `${base}-${i}`
        return (
          <div key={it.q}>
            <h3 className="font-sans">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className="flex gap-5 md:gap-8">
                  <span className={`mt-1 font-mono text-xs ${dark ? 'text-bone/40' : 'text-ink/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-xl leading-snug md:text-2xl" style={{ fontWeight: 380 }}>{it.q}</span>
                </span>
                <span aria-hidden="true" className={`relative mt-2 h-4 w-4 shrink-0 transition-transform duration-500 ease-silk ${isOpen ? 'rotate-45' : ''}`}>
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-2xl pb-7 pl-10 md:pl-14 ${dark ? 'text-bone/70' : 'text-ink/70'} leading-relaxed`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
