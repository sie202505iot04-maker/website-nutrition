import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { neverList } from '@/data/content'
import { Split } from '@/components/ui/Split'

export function NeverList() {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.nv-row').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 78%', once: true } })
        tl.from(row.querySelector('.nv-name'), { yPercent: 100, duration: 1 })
          .from(row.querySelector('.nv-strike'), { scaleX: 0, duration: 0.9, ease: 'expo.inOut' }, '-=0.35')
          .from(row.querySelector('.nv-note'), { autoAlpha: 0, x: -12, duration: 0.8 }, '-=0.5')
      })
    }, el)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} className="bg-paper py-28 md:py-40" aria-labelledby="never-title">
      <div className="frame grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-jaggery" data-fade="">Quality promise</p>
          <Split as="h2" id="never-title" className="display-md mt-6" text="What we *don’t* use." />
          <p className="mt-6 max-w-xs text-ink/65" data-fade="0.1">Purity isn’t about what you add. It’s about what you leave out.</p>
        </div>
        <ul className="lg:col-span-8">
          {neverList.map((n) => (
            <li key={n.name} className="nv-row flex flex-col gap-2 border-b border-ink/10 py-6 sm:flex-row sm:items-center sm:justify-between">
              <span className="relative inline-block overflow-hidden">
                <span className="nv-name block font-display text-[clamp(1.9rem,4.4vw,3.6rem)] leading-none text-ink/80" style={{ fontWeight: 330 }}>
                  <span className="sr-only">No </span>{n.name}
                </span>
                <span aria-hidden="true" className="nv-strike absolute left-0 right-0 top-1/2 h-[2px] origin-left bg-jaggery" />
              </span>
              <span className="nv-note text-sm uppercase tracking-[0.16em] text-ink/50">{n.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
