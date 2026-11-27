import { useEffect } from 'react'

/**
 * First-visit intro. The markup lives in index.html (#intro) so it paints instantly;
 * this component waits for fonts + a short minimum, then wipes it away.
 * Skipped for reduced motion, repeat visits in a session, and automated browsers.
 */
export function Loader() {
  useEffect(() => {
    const root = document.documentElement
    const el = document.getElementById('intro')
    if (!el || !root.classList.contains('is-loading')) return
    const num = el.querySelector('.i-num')
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1000)
      if (num) num.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))])
    const min = new Promise((r) => setTimeout(r, 1000))
    let cancelled = false
    Promise.all([fonts, min]).then(() => {
      if (cancelled) return
      try { sessionStorage.setItem('nowa-intro', '1') } catch { /* private mode */ }
      const anim = el.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 900, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' })
      anim.onfinish = () => { root.classList.remove('is-loading'); el.remove() }
    })
    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [])
  return null
}
