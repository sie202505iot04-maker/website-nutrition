import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '@/config/site'
import { Wordmark } from '@/components/brand/Wordmark'
import { useLenis } from '@/lib/SmoothScroll'

const DARK_HERO = ['/', '/ingredients', '/story']

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()
  const overDark = (DARK_HERO.includes(pathname) || /^\/journal\/.+/.test(pathname)) && !scrolled

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 400 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const l = lenis?.current
    if (open) { l?.stop(); document.body.style.overflow = 'hidden' }
    else { l?.start(); document.body.style.overflow = '' }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  const tone = open ? 'text-bone' : overDark ? 'text-bone' : 'text-ink'

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">Skip to content</a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-700 ease-silk ${hidden && !open ? '-translate-y-full' : ''} ${scrolled && !open ? 'bg-paper/80 shadow-[0_1px_0_rgba(15,21,18,.08)] backdrop-blur-xl' : ''} ${tone}`}
      >
        <div className="frame flex h-[72px] items-center justify-between md:h-20">
          <Link to="/" className="relative z-10 text-[1.9rem] md:text-[2.1rem]" aria-label="Nowa home">
            <Wordmark />
          </Link>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.82rem] font-medium tracking-wide">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className="link-underline pb-1">{l.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/contact?topic=order"
              className={`hidden h-10 items-center rounded-full px-5 text-[0.8rem] font-semibold transition-colors duration-500 sm:inline-flex ${overDark ? 'bg-bone text-ink hover:bg-honey' : 'bg-ink text-bone hover:bg-jaggery'}`}
            >
              Enquire to order
            </Link>
            <button
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-silk ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-silk ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink text-bone lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="frame flex flex-1 flex-col justify-center pt-20">
              <ul className="space-y-1">
                {[{ to: '/', label: 'Home' }, ...navLinks].map((l, i) => (
                  <li key={l.to} className="overflow-hidden">
                    <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.8, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}>
                      <NavLink to={l.to} end className={({ isActive }) => `flex items-baseline gap-4 py-1.5 font-display text-[2.6rem] leading-tight ${isActive ? 'italic text-honey' : ''}`}>
                        <span className="font-mono text-xs text-bone/40">{String(i + 1).padStart(2, '0')}</span>
                        {l.label}
                      </NavLink>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div className="frame pb-10" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }}>
              <Link to="/contact?topic=order" className="flex h-12 items-center justify-center rounded-full bg-bone text-sm font-semibold text-ink">Enquire to order</Link>
              <p className="mt-6 text-sm text-bone/50">Where health meets taste.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
