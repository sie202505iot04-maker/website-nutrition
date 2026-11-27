import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

/* ---------- label textures (drawn on canvas, original artwork) ---------- */
export function useLabelTexture(opts: { title: string; sub: string; bg: string; fg: string; accent: string; w?: number; h?: number; scale?: number; centerY?: number }) {
  return useMemo(() => {
    const { title, sub, bg, fg, accent, w = 1024, h = 1024 } = opts
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')!
    g.fillStyle = bg
    g.fillRect(0, 0, w, h)
    // fine paper grain
    for (let i = 0; i < 3500; i++) {
      g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.04})`
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2)
    }
    const u = Math.min(w, h) * (opts.scale ?? 1)
    const cy = h * (opts.centerY ?? 0.5)
    g.fillStyle = fg
    g.textAlign = 'center'
    g.font = `italic 400 ${u * 0.2}px "Fraunces Variable", Georgia, serif`
    g.fillText('nowa', w / 2, cy - u * 0.03)
    const tw = g.measureText('nowa').width
    g.fillStyle = accent
    g.beginPath()
    g.arc(w / 2 + tw / 2 + u * 0.025, cy - u * 0.045, u * 0.018, 0, Math.PI * 2)
    g.fill()
    g.fillStyle = fg
    g.globalAlpha = 0.3
    g.fillRect(w / 2 - u * 0.25, cy + u * 0.03, u * 0.5, Math.max(2, u * 0.003))
    g.globalAlpha = 1
    g.font = `600 ${u * 0.045}px "Manrope Variable", sans-serif`
    ;(g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${u * 0.012}px`
    g.fillText(title, w / 2, cy + u * 0.12)
    g.globalAlpha = 0.6
    g.font = `500 ${u * 0.032}px "Manrope Variable", sans-serif`
    ;(g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${u * 0.006}px`
    g.fillText(sub, w / 2, cy + u * 0.19)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts.title, opts.sub, opts.bg, opts.fg, opts.accent])
}

/* ---------- Jar (peanut butter) ---------- */
export function Jar(props: JSX.IntrinsicElements['group']) {
  const label = useLabelTexture({ title: 'PEANUT BUTTER', sub: 'COLD-PRESSED · SINGLE-ORIGIN', bg: '#F3EEE6', fg: '#0F1512', accent: '#B5733A', w: 2048, h: 900, scale: 1.3, centerY: 0.5 })
  const profile = useMemo(() => {
    const pts: THREE.Vector2[] = []
    pts.push(new THREE.Vector2(0, -1))
    pts.push(new THREE.Vector2(0.62, -1))
    pts.push(new THREE.Vector2(0.7, -0.92))
    pts.push(new THREE.Vector2(0.72, 0.62))
    pts.push(new THREE.Vector2(0.62, 0.78))
    pts.push(new THREE.Vector2(0.56, 0.82))
    pts.push(new THREE.Vector2(0.56, 0.9))
    return pts
  }, [])
  return (
    <group {...props}>
      <mesh castShadow>
        <latheGeometry args={[profile, 64]} />
        <meshPhysicalMaterial color="#8A5530" roughness={0.18} metalness={0} clearcoat={1} clearcoatRoughness={0.1} sheen={0.4} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.728, 0.728, 0.9, 64, 1, true, -Math.PI * 0.45, Math.PI * 0.9]} />
        <meshStandardMaterial map={label} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.26, 64]} />
        <meshStandardMaterial color="#0F1512" roughness={0.35} metalness={0.2} />
      </mesh>
    </group>
  )
}

/* ---------- Pouch (oats / protein) ---------- */
export function Pouch({ title = 'PROTEIN OATS', sub = '25G PROTEIN · NO SUGAR ADDED', color = '#E9DCC6', fg = '#0F1512', accent = '#B5733A', ...props }: JSX.IntrinsicElements['group'] & { title?: string; sub?: string; color?: string; fg?: string; accent?: string }) {
  const label = useLabelTexture({ title, sub, bg: color, fg, accent, w: 1024, h: 1460, scale: 0.95, centerY: 0.5 })
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(1.3, 1.85, 0.42, 24, 32, 8)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const nx = v.x / 0.65
      const ny = (v.y + 0.925) / 1.85 // 0 bottom → 1 top
      const pillow = Math.cos(nx * Math.PI * 0.5) * Math.sin(Math.min(1, ny * 1.15) * Math.PI * 0.95)
      v.z *= Math.max(0.06, pillow)
      if (ny > 0.92) v.z *= 0.15 // sealed top
      v.x *= 1 - 0.05 * ny
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <meshPhysicalMaterial key={i} attach={`material-${i}`} color={i === 4 ? '#ffffff' : color} map={i === 4 ? label : null} roughness={0.55} sheen={1} sheenColor="#ffffff" sheenRoughness={0.6} clearcoat={0.15} />
        ))}
      </mesh>
    </group>
  )
}

/* ---------- Bar ---------- */
export function Bar(props: JSX.IntrinsicElements['group']) {
  const label = useLabelTexture({ title: 'PROTEIN BAR', sub: '20G · CHOCOLATE ALMOND', bg: '#3B2A21', fg: '#F3EEE6', accent: '#D99A5B', w: 1024, h: 1024 })
  return (
    <group {...props}>
      <RoundedBox args={[1.9, 0.62, 0.22]} radius={0.06} smoothness={4} castShadow>
        <meshPhysicalMaterial color="#3B2A21" roughness={0.3} metalness={0.25} clearcoat={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, 0.112]}>
        <planeGeometry args={[0.62, 0.62]} />
        <meshStandardMaterial map={label} roughness={0.5} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.0, 0, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.12, 0.6, 0.05]} />
          <meshStandardMaterial color="#2A1E18" roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Almonds (instanced) ---------- */
function almondGeometry() {
  const g = new THREE.SphereGeometry(1, 28, 20)
  const p = g.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const taper = 1 - Math.max(0, v.y) * 0.45
    v.x *= 0.55 * taper
    v.z *= 0.32 * taper
    v.y *= 1
    v.multiplyScalar(1 + (Math.sin(v.x * 18) * Math.cos(v.y * 14)) * 0.012)
    p.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

type Spread = { count: number; radius: number; scale?: number; seed?: number; height?: number }

function useScatter({ count, radius, scale = 1, seed = 1, height = 1 }: Spread) {
  return useMemo(() => {
    let s = seed
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: count }, () => {
      const a = rnd() * Math.PI * 2
      const r = radius * (0.35 + rnd() * 0.65)
      return {
        pos: new THREE.Vector3(Math.cos(a) * r, (rnd() - 0.5) * height * 2, Math.sin(a) * r * 0.6),
        rot: new THREE.Euler(rnd() * Math.PI, rnd() * Math.PI, rnd() * Math.PI),
        scale: scale * (0.75 + rnd() * 0.5),
        speed: 0.2 + rnd() * 0.6,
        phase: rnd() * Math.PI * 2,
      }
    })
  }, [count, radius, scale, seed, height])
}

export function Almonds({ spread, animate = true, ...props }: JSX.IntrinsicElements['group'] & { spread: Spread; animate?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(almondGeometry, [])
  const items = useScatter(spread)
  useInstances(ref, items, animate)
  return (
    <group {...props}>
      <instancedMesh ref={ref} args={[geo, undefined, items.length]} castShadow>
        <meshPhysicalMaterial color="#8E5632" roughness={0.62} sheen={0.6} sheenColor="#E0A878" />
      </instancedMesh>
    </group>
  )
}

export function OatFlakes({ spread, animate = true, ...props }: JSX.IntrinsicElements['group'] & { spread: Spread; animate?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(1, 1, 0.08, 18, 1)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const ang = Math.atan2(v.z, v.x)
      const wob = 1 + Math.sin(ang * 3) * 0.12 + Math.cos(ang * 5) * 0.06
      v.x *= wob * 0.8
      v.z *= wob * 0.55
      v.y += (v.x * v.x) * 0.08
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
  const items = useScatter(spread)
  useInstances(ref, items, animate)
  return (
    <group {...props}>
      <instancedMesh ref={ref} args={[geo, undefined, items.length]} castShadow>
        <meshStandardMaterial color="#E2CFA6" roughness={0.85} />
      </instancedMesh>
    </group>
  )
}

export function PowderCloud({ count = 1400, radius = 1.6, color = '#E8E2D4', animate = true }: { count?: number; radius?: number; color?: string; animate?: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const u = Math.random(), v = Math.random()
      const th = u * Math.PI * 2, ph = Math.acos(2 * v - 1)
      const r = radius * Math.cbrt(Math.random())
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th)
      arr[i * 3 + 1] = r * Math.cos(ph) * 0.7
      arr[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
    }
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return g
  }, [count, radius])
  useFrame((_, dt) => {
    if (animate && ref.current) ref.current.rotation.y += dt * 0.08
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.028} color={color} transparent opacity={0.85} depthWrite={false} sizeAttenuation />
    </points>
  )
}

export function HoneyDrop(props: JSX.IntrinsicElements['mesh']) {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 64, 64)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const t = (v.y + 1) / 2 // 0 bottom 1 top
      const k = 1 - Math.pow(t, 2.2) * 0.92
      v.x *= k
      v.z *= k
      v.y *= 1.35
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <mesh geometry={geo} castShadow {...props}>
      <meshPhysicalMaterial color="#E3A43F" transmission={0.85} thickness={1.4} roughness={0.05} ior={1.48} attenuationColor="#B86A12" attenuationDistance={0.9} clearcoat={1} />
    </mesh>
  )
}

function useInstances(ref: React.RefObject<THREE.InstancedMesh>, items: ReturnType<typeof useScatter>, animate: boolean) {
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    items.forEach((it, i) => {
      dummy.position.copy(it.pos)
      dummy.rotation.copy(it.rot)
      dummy.scale.setScalar(it.scale)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  }, [items, dummy, ref])
  useFrame(({ clock }) => {
    const m = ref.current
    if (!m || !animate) return
    const t = clock.elapsedTime
    items.forEach((it, i) => {
      dummy.position.set(it.pos.x, it.pos.y + Math.sin(t * it.speed + it.phase) * 0.08, it.pos.z)
      dummy.rotation.set(it.rot.x + t * it.speed * 0.3, it.rot.y + t * it.speed * 0.2, it.rot.z)
      dummy.scale.setScalar(it.scale)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })
}
