/** Original typographic wordmark for the redesign (does not reuse the source logo). */
export function Wordmark({ className = '', muted = false }: { className?: string; muted?: boolean }) {
  return (
    <span className={`inline-flex items-baseline font-display leading-none ${className}`} style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1", fontWeight: 420, letterSpacing: '-0.04em' }}>
      nowa<span className={`ml-[0.06em] inline-block h-[0.2em] w-[0.2em] rounded-full ${muted ? 'bg-current' : 'bg-jaggery'}`} aria-hidden="true" />
      <span className="sr-only"> — home</span>
    </span>
  )
}
