import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

const lines = [
  { pre: '“Healthy” food', post: 'isn’t always healthy.' },
  { pre: '“High protein”', post: 'isn’t always high quality.' },
  { pre: 'And labels?', post: 'Mostly confusing.' },
]

export function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.mf-line').forEach((line) => {
        gsap.fromTo(line.querySelectorAll('.mf-w'), { opacity: 0.22 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: line, start: 'top 85%', end: 'top 40%', scrub: true } })
      })
      gsap.from('.mf-fix', { yPercent: 100, duration: 1.4, scrollTrigger: { trigger: '.mf-fix', start: 'top 90%', once: true } })
    }, el)
    return () => ctx.revert()
  }, [])
  const words = (s: string, cls = '') => s.split(' ').map((w, i) => <span key={i} className={`mf-w ${cls}`}>{w} </span>)
  return (
    <section ref={ref} className="relative bg-paper py-28 md:py-44" aria-labelledby="manifesto-title">
      <div className="frame">
        <p className="eyebrow text-jaggery" id="manifesto-title">The problem we set out to fix</p>
        <div className="mt-12 space-y-8 md:space-y-10">
          {lines.map((l) => (
            <p key={l.pre} className="mf-line display-lg max-w-[18ch]">
              {words(l.pre, 'italic')}
              {words(l.post)}
            </p>
          ))}
          <div className="overflow-hidden pt-4">
            <p className="mf-fix display-lg text-jaggery">So we decided to fix it.</p>
          </div>
        </div>
        <div className="mt-24 grid gap-10 border-t border-ink/10 pt-10 md:mt-36 md:grid-cols-12">
          <h2 className="display-md md:col-span-5" data-fade="">We make <em className="text-jaggery">real</em> food.</h2>
          <p className="lede text-ink/70 md:col-span-6 md:col-start-7" data-fade="0.1">
            Food so clean that we declare each and every ingredient, proudly and upfront. If it goes into the pack, it goes on the label, in words you recognise.
          </p>
        </div>
      </div>
    </section>
  )
}
