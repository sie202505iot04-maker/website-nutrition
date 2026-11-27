import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'ghost' | 'light' | 'text'
const styles: Record<Variant, string> = {
  solid: 'bg-ink text-bone hover:bg-jaggery',
  light: 'bg-bone text-ink hover:bg-honey',
  ghost: 'ring-1 ring-inset ring-current hover:bg-ink hover:text-bone hover:ring-ink',
  text: 'px-0 py-0 h-auto link-underline rounded-none',
}

interface Props { to?: string; href?: string; onClick?: () => void; children: ReactNode; variant?: Variant; className?: string; type?: 'button' | 'submit'; disabled?: boolean; ariaLabel?: string }

export function Cta({ to, href, onClick, children, variant = 'solid', className = '', type = 'button', disabled, ariaLabel }: Props) {
  const cls = `group inline-flex h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors duration-500 ease-silk disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 ease-silk group-hover:translate-x-1"><path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
    </>
  )
  if (to) return <Link to={to} className={cls} aria-label={ariaLabel}>{inner}</Link>
  if (href) return <a href={href} className={cls} aria-label={ariaLabel}>{inner}</a>
  return <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>{inner}</button>
}
