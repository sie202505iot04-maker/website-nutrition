import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useNearViewport, useReducedMotion } from '@/lib/motion'

const HeroScene = lazy(() => import('./HeroScene'))
const IngredientScene = lazy(() => import('./IngredientScene'))

/**
 * Only run real-time 3D where it will be smooth: hardware WebGL, not a software rasteriser,
 * not Save-Data, and not very low-end CPUs. Everyone else gets the static illustrated fallback.
 */
let capable: boolean | null = null
export const canRun3D = () => {
  if (capable !== null) return capable
  try {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    if (nav.connection?.saveData) return (capable = false)
    if ((nav.hardwareConcurrency || 4) <= 2 || (nav.deviceMemory || 4) < 2) return (capable = false)
    const c = document.createElement('canvas')
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null
    if (!gl) return (capable = false)
    const dbg = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    capable = !/swiftshader|llvmpipe|software|basic render/i.test(renderer) || new URLSearchParams(location.search).has('force3d')
    return capable
  } catch {
    return (capable = false)
  }
}

/** Mounts a WebGL scene only after first paint / when near the viewport; shows `fallback` otherwise. */
export function LazyScene({ kind, fallback, className = '', props = {} }: { kind: 'hero' | 'ingredient'; fallback: ReactNode; className?: string; props?: Record<string, unknown> }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref, '300px')
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (!canRun3D()) return
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    const id = idle ? idle(() => setReady(true), { timeout: 2000 }) : window.setTimeout(() => setReady(true), 300)
    return () => { if (!idle) clearTimeout(id) }
  }, [])
  useEffect(() => { if (near && ready) setMounted(true) }, [near, ready])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Scene = (kind === 'hero' ? HeroScene : IngredientScene) as React.ComponentType<any>
  return (
    <div ref={ref} className={/\babsolute\b/.test(className) ? className : `relative ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${mounted ? 'opacity-0' : 'opacity-100'}`}>{fallback}</div>
      {mounted && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-[fadein_1.2s_ease_forwards] opacity-0">
            <Scene still={reduced} active={near} running={near} {...(props as object)} />
          </div>
        </Suspense>
      )}
    </div>
  )
}
