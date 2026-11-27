import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * Declarative scroll effects for everything inside `scope`:
 *  [data-split]        words rise out of a mask (pairs with <Split/>)
 *  [data-fade]         fade + lift; value = delay
 *  [data-stagger]      children reveal one after another
 *  [data-mask]         clip-path wipe for media blocks
 *  [data-parallax]     y-drift while scrolling; value = strength (-1..1)
 *  [data-line]         hairline draws from left
 * Content is visible by default; animations use .from() so no-JS/prerender stays readable.
 */
export function useScrollFx(scope: RefObject<HTMLElement>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return
    // Elements near the first screen animate immediately; the rest are wired up when the browser is idle
    // (they are off-screen, so there is no visible flash) to keep the initial main-thread work small.
    const near = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 1.25
    const ctx = gsap.context(() => {}, root)
    const setup = (filter: (el: Element) => boolean) => ctx.add(() => {
      const pick = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, root).filter(filter)
      const st = (el: Element, start = 'top 86%') => ({ trigger: el, start, once: true })

      pick('[data-split]').forEach((el) => {
        const words = el.querySelectorAll('.split-inner')
        gsap.from(words, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.045, scrollTrigger: st(el, 'top 90%') })
      })
      pick('[data-fade]').forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 28, duration: 1.1, delay: parseFloat(el.dataset.fade || '0') || 0, scrollTrigger: st(el) })
      })
      pick('[data-stagger]').forEach((el) => {
        gsap.from(el.children, { autoAlpha: 0, y: 36, duration: 1, stagger: 0.08, scrollTrigger: st(el) })
      })
      pick('[data-mask]').forEach((el) => {
        const dir = el.dataset.mask || 'up'
        const from = dir === 'left' ? 'inset(0 100% 0 0)' : dir === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'
        gsap.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: st(el, 'top 85%') })
        const inner = el.querySelector('[data-mask-inner]')
        if (inner) gsap.from(inner, { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: st(el, 'top 85%') })
      })
      pick('[data-parallax]').forEach((el) => {
        const s = parseFloat(el.dataset.parallax || '0.2')
        gsap.fromTo(el, { yPercent: -12 * s * 2 }, { yPercent: 12 * s * 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      pick('[data-line]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'expo.inOut', scrollTrigger: st(el, 'top 92%') })
      })
    })
    setup(near)
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }
    const later = () => { setup((el) => !near(el)); ScrollTrigger.refresh() }
    const idleId = w.requestIdleCallback ? w.requestIdleCallback(later, { timeout: 1500 }) : window.setTimeout(later, 400)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(id)
      if (w.cancelIdleCallback) w.cancelIdleCallback(idleId)
      else clearTimeout(idleId)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
