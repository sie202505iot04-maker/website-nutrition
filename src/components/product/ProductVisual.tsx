import { useId } from 'react'
import type { Product } from '@/data/products'

/**
 * Original, illustrative packaging render drawn in SVG.
 * The source site's product photos are not reused; replace with licensed photography when available.
 */
export function ProductVisual({ product, className = '', showCaption = false, eager = false }: { product: Product; className?: string; showCaption?: boolean; eager?: boolean }) {
  if (product.image) return <ProductPhoto product={product} className={className} eager={eager} />
  return <ProductRender product={product} className={className} showCaption={showCaption} />
}

/** Brand-supplied pack photograph: cut out, never stretched (object-contain), soft studio shadow. */
function ProductPhoto({ product, className, eager }: { product: Product; className: string; eager: boolean }) {
  const img = product.image!
  return (
    <figure className={/\b(absolute|fixed)\b/.test(className) ? className : `relative ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-[18%] bottom-[2%] h-[6%] rounded-[50%] bg-ink/25 blur-xl" />
      <img
        src={img.src}
        width={img.width}
        height={img.height}
        alt={img.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
        className="relative h-full w-full object-contain [filter:drop-shadow(0_18px_28px_rgba(15,21,18,.18))_drop-shadow(0_3px_6px_rgba(15,21,18,.12))]"
      />
    </figure>
  )
}

function ProductRender({ product, className, showCaption }: { product: Product; className: string; showCaption: boolean }) {
  const uid = useId().replace(/:/g, '')
  const { pack, tone, accent, label } = product.visual
  const g = (n: string) => `${n}-${uid}`
  const light = isLight(tone)
  const ink = light ? '#0F1512' : '#F3EEE6'

  const Label = ({ y, w = 150, size = 30 }: { y: number; w?: number; size?: number }) => (
    <g>
      <text x="200" y={y} textAnchor="middle" fill={ink} style={{ font: `italic 400 ${size}px 'Fraunces Variable', Georgia, serif`, letterSpacing: '-0.5px' }}>nowa</text>
      <circle cx={200 + size * 1.05} cy={y - 2} r={size * 0.09} fill={accent} />
      <line x1={200 - w / 2} x2={200 + w / 2} y1={y + 16} y2={y + 16} stroke={ink} strokeOpacity=".25" />
      <text x="200" y={y + 38} textAnchor="middle" fill={ink} style={{ font: "600 11px 'Manrope Variable', sans-serif", letterSpacing: '3.5px' }}>{label}</text>
      {product.highlight[0] && (
        <text x="200" y={y + 58} textAnchor="middle" fill={ink} fillOpacity=".65" style={{ font: "500 10px 'Manrope Variable', sans-serif", letterSpacing: '1.5px' }}>{product.highlight[0].toUpperCase()}</text>
      )}
    </g>
  )

  return (
    <figure className={/\b(absolute|fixed)\b/.test(className) ? className : `relative ${className}`}>
      <svg viewBox="0 0 400 500" role="img" aria-label={`${product.name} — illustrative packaging render`} className="h-full w-full">
        <defs>
          <linearGradient id={g('body')} x1="0" x2="1">
            <stop offset="0" stopColor={shade(tone, -0.22)} />
            <stop offset=".35" stopColor={shade(tone, 0.12)} />
            <stop offset=".55" stopColor={tone} />
            <stop offset="1" stopColor={shade(tone, -0.3)} />
          </linearGradient>
          <linearGradient id={g('sheen')} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".3" stopColor="#fff" stopOpacity=".28" />
            <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={g('shadow')}>
            <stop offset="0" stopColor="#0F1512" stopOpacity=".38" />
            <stop offset="1" stopColor="#0F1512" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={g('glass')} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".05" />
            <stop offset=".2" stopColor="#fff" stopOpacity=".45" />
            <stop offset=".3" stopColor="#fff" stopOpacity=".05" />
            <stop offset=".85" stopColor="#fff" stopOpacity=".15" />
            <stop offset="1" stopColor="#fff" stopOpacity=".02" />
          </linearGradient>
        </defs>

        <ellipse cx="200" cy="452" rx="130" ry="18" fill={`url(#${g('shadow')})`} />

        {pack === 'pouch' && (
          <g>
            <path d="M112 92 Q110 80 122 78 H278 Q290 80 288 92 L300 420 Q302 440 282 442 H118 Q98 440 100 420 Z" fill={`url(#${g('body')})`} />
            <path d="M112 92 H288 L289 112 H111 Z" fill="#000" fillOpacity=".12" />
            <path d="M126 78 H274" stroke="#fff" strokeOpacity=".25" strokeDasharray="2 4" />
            <path d="M112 92 Q110 80 122 78 H278 Q290 80 288 92 L300 420 Q302 440 282 442 H118 Q98 440 100 420 Z" fill={`url(#${g('sheen')})`} />
            <Label y={250} />
          </g>
        )}

        {pack === 'tub' && (
          <g>
            <path d="M108 150 H292 L284 420 Q282 444 200 446 Q118 444 116 420 Z" fill={`url(#${g('body')})`} />
            <ellipse cx="200" cy="150" rx="92" ry="16" fill={shade(tone, -0.35)} />
            <path d="M100 112 H300 V146 Q300 162 200 164 Q100 162 100 146 Z" fill={shade(accent, -0.05)} />
            <ellipse cx="200" cy="112" rx="100" ry="16" fill={shade(accent, 0.12)} />
            <path d="M108 150 H292 L284 420 Q282 444 200 446 Q118 444 116 420 Z" fill={`url(#${g('sheen')})`} />
            <Label y={278} />
          </g>
        )}

        {pack === 'jar' && (
          <g>
            <path d="M118 170 Q118 150 140 146 H260 Q282 150 282 170 V418 Q282 446 252 446 H148 Q118 446 118 418 Z" fill={`url(#${g('body')})`} />
            <rect x="130" y="104" width="140" height="48" rx="8" fill={shade(accent, -0.08)} />
            <rect x="130" y="104" width="140" height="10" rx="5" fill="#fff" fillOpacity=".25" />
            {Array.from({ length: 13 }).map((_, i) => (
              <line key={i} x1={140 + i * 10} x2={140 + i * 10} y1="116" y2="148" stroke="#000" strokeOpacity=".08" />
            ))}
            <rect x="124" y="230" width="152" height="150" rx="4" fill={accent} />
            <path d="M118 170 Q118 150 140 146 H260 Q282 150 282 170 V418 Q282 446 252 446 H148 Q118 446 118 418 Z" fill={`url(#${g('glass')})`} />
            <g style={{ color: '#0F1512' }}>
              <text x="200" y="282" textAnchor="middle" fill="#0F1512" style={{ font: "italic 400 30px 'Fraunces Variable', Georgia, serif" }}>nowa</text>
              <circle cx="232" cy="280" r="2.7" fill={tone} />
              <line x1="140" x2="260" y1="298" y2="298" stroke="#0F1512" strokeOpacity=".25" />
              <text x="200" y="320" textAnchor="middle" fill="#0F1512" style={{ font: "600 11px 'Manrope Variable', sans-serif", letterSpacing: '3.5px' }}>{label}</text>
              <text x="200" y="342" textAnchor="middle" fill="#0F1512" fillOpacity=".6" style={{ font: "500 9.5px 'Manrope Variable', sans-serif", letterSpacing: '1.5px' }}>COLD-PRESSED</text>
            </g>
          </g>
        )}

        {pack === 'bar' && (
          <g transform="rotate(-14 200 290)">
            <path d="M70 230 L86 222 L78 214 L94 206 V374 L78 366 L86 358 L70 350 Z" fill={shade(tone, -0.2)} />
            <path d="M330 230 L314 222 L322 214 L306 206 V374 L322 366 L314 358 L330 350 Z" fill={shade(tone, -0.25)} />
            <rect x="92" y="206" width="216" height="168" rx="10" fill={`url(#${g('body')})`} />
            <rect x="92" y="206" width="216" height="168" rx="10" fill={`url(#${g('sheen')})`} />
            <rect x="92" y="330" width="216" height="6" fill={accent} />
            <text x="200" y="272" textAnchor="middle" fill={ink} style={{ font: "italic 400 34px 'Fraunces Variable', Georgia, serif" }}>nowa</text>
            <circle cx="238" cy="270" r="3" fill={accent} />
            <text x="200" y="302" textAnchor="middle" fill={ink} style={{ font: "600 10.5px 'Manrope Variable', sans-serif", letterSpacing: '3px' }}>20G PROTEIN</text>
            <text x="200" y="320" textAnchor="middle" fill={ink} fillOpacity=".6" style={{ font: "500 9.5px 'Manrope Variable', sans-serif", letterSpacing: '1.6px' }}>CHOCOLATE ALMOND</text>
          </g>
        )}

        {pack === 'carton' && (
          <g>
            <path d="M262 96 L306 120 V430 L262 446 Z" fill={shade(tone, -0.32)} />
            <path d="M104 96 H262 L306 120 H148 Z" fill={shade(tone, 0.18)} />
            <rect x="104" y="96" width="158" height="350" fill={`url(#${g('body')})`} />
            <rect x="104" y="96" width="158" height="350" fill={`url(#${g('sheen')})`} />
            <rect x="118" y="130" width="130" height="1" fill={accent} fillOpacity=".5" />
            <text x="183" y="232" textAnchor="middle" fill={accent} style={{ font: "italic 400 32px 'Fraunces Variable', Georgia, serif" }}>nowa</text>
            <circle cx="219" cy="230" r="2.8" fill={accent} />
            <text x="183" y="268" textAnchor="middle" fill={accent} style={{ font: "600 11px 'Manrope Variable', sans-serif", letterSpacing: '3.5px' }}>{label}</text>
            <text x="183" y="290" textAnchor="middle" fill={accent} fillOpacity=".7" style={{ font: "500 9.5px 'Manrope Variable', sans-serif", letterSpacing: '1.5px' }}>20G PROTEIN</text>
            <circle cx="183" cy="370" r="34" fill="none" stroke={accent} strokeOpacity=".4" />
            <circle cx="183" cy="370" r="24" fill={accent} fillOpacity=".12" />
          </g>
        )}
      </svg>
      {showCaption && <figcaption className="mt-2 text-center text-[0.65rem] uppercase tracking-[0.18em] opacity-50">Illustrative render</figcaption>}
    </figure>
  )
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
}
function isLight(hex: string) {
  const [r, g, b] = hexToRgb(hex)
  return (r * 299 + g * 587 + b * 114) / 1000 > 140
}
function shade(hex: string, amt: number) {
  const [r, g, b] = hexToRgb(hex)
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)))
  return `#${[f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join('')}`
}
