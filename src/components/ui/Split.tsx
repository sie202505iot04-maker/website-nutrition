import { createElement, Fragment } from 'react'

interface SplitProps {
  /** Use *word* for italic accent words, | for a forced line break */
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  className?: string
  id?: string
}

/** Renders text as masked words for GSAP reveals while staying a single readable heading for SEO/screen readers. */
export function Split({ text, as = 'h2', className = '', id }: SplitProps) {
  const lines = text.split('|')
  return createElement(
    as,
    { className, 'data-split': '', id, 'aria-label': text.replace(/[*|]/g, '').replace(/\s+/g, ' ') },
    lines.map((line, li) => (
      <Fragment key={li}>
        {line.trim().split(/\s+/).map((w, wi) => {
          const em = /^\*.*\*[.,!?]?$/.test(w)
          const clean = w.replace(/\*/g, '')
          return (
            <Fragment key={wi}>
              <span className="split-word" aria-hidden="true">
                <span className={`split-inner ${em ? 'font-display italic text-accent' : ''}`}>{clean}</span>
              </span>{' '}
            </Fragment>
          )
        })}
        {li < lines.length - 1 && <br />}
      </Fragment>
    )),
  )
}
