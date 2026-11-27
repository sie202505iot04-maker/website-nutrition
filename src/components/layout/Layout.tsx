import { Suspense, useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { Loader } from './Loader'
import { useLenis, scrollToTop } from '@/lib/SmoothScroll'
import { ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/lib/motion'

export function Layout() {
  const location = useLocation()
  const lenis = useLenis()
  const reduced = useReducedMotion()
  const first = useRef(true)
  const outlet = useOutlet()

  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (location.hash) return
    scrollToTop(lenis?.current)
  }, [location.pathname, location.hash, lenis])

  useEffect(() => {
    if (!location.hash) return
    const el = document.querySelector(location.hash)
    if (el) setTimeout(() => (lenis?.current ? lenis.current.scrollTo(el as HTMLElement, { offset: -90 }) : el.scrollIntoView()), 350)
  }, [location.hash, lenis])

  return (
    <>
      <Loader />
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => { scrollToTop(lenis?.current); ScrollTrigger.refresh() }}>
        <motion.main
          id="main"
          key={location.pathname}
          tabIndex={-1}
          className="outline-none"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -16, transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] } }}
        >
          <Suspense fallback={<PageFallback />}>
            {outlet}
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  )
}

function PageFallback() {
  return <div className="flex min-h-[100svh] items-center justify-center" role="status"><span className="eyebrow text-ink/40">Loading</span></div>
}
