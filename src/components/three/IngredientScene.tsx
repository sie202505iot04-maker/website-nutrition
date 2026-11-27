import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { Almonds, OatFlakes, PowderCloud, HoneyDrop } from './objects'
import { Studio } from './Studio'
import type { Ingredient } from '@/data/content'

function Slot({ show, children }: { show: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const target = show ? 1 : 0.0001
    const k = 1 - Math.pow(0.0005, dt)
    const s = g.scale.x + (target - g.scale.x) * k
    g.scale.setScalar(s)
    g.rotation.y += dt * 0.15
    g.visible = s > 0.01
  })
  return <group ref={ref} scale={show ? 1 : 0.0001}>{children}</group>
}

function Grains({ count, color, shape, seed = 1 }: { count: number; color: string; shape: 'pea' | 'rice'; seed?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(() => (shape === 'pea' ? new THREE.SphereGeometry(0.11, 18, 14) : new THREE.CapsuleGeometry(0.035, 0.14, 4, 10)), [shape])
  const mats = useMemo(() => {
    let s = seed
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    const d = new THREE.Object3D()
    return Array.from({ length: count }, () => {
      const a = r() * Math.PI * 2, rad = 0.9 + r() * 1.1
      d.position.set(Math.cos(a) * rad, (r() - 0.5) * 1.8, Math.sin(a) * rad * 0.7)
      d.rotation.set(r() * 3, r() * 3, r() * 3)
      d.updateMatrix()
      return d.matrix.clone()
    })
  }, [count, seed])
  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} onUpdate={(m) => { mats.forEach((mm, i) => m.setMatrixAt(i, mm)); m.instanceMatrix.needsUpdate = true }}>
      <meshPhysicalMaterial color={color} roughness={shape === 'pea' ? 0.35 : 0.55} clearcoat={shape === 'pea' ? 0.6 : 0} />
    </instancedMesh>
  )
}

export default function IngredientScene({ active, still = false, running = true }: { active: Ingredient['id']; still?: boolean; running?: boolean }) {
  const a = !still
  return (
    <Canvas
      dpr={[1, 1.6]}
      shadows
      frameloop={running ? 'always' : 'never'}
      camera={{ position: [0, 0.3, 6.4], fov: 34 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Studio />
        <Float speed={a ? 1.2 : 0} floatIntensity={a ? 0.5 : 0} rotationIntensity={a ? 0.2 : 0}>
          <Slot show={active === 'oats'}>
            <OatFlakes spread={{ count: 60, radius: 2, scale: 0.2, seed: 11, height: 1.2 }} animate={a} />
          </Slot>
          <Slot show={active === 'protein'}>
            <PowderCloud count={1600} radius={1.5} animate={a} />
            <Grains count={26} color="#8FA068" shape="pea" seed={5} />
            <Grains count={40} color="#F1ECE0" shape="rice" seed={9} />
          </Slot>
          <Slot show={active === 'honey'}>
            <HoneyDrop scale={0.9} position={[0, 0.1, 0]} />
            <HoneyDrop scale={0.22} position={[1.4, -0.6, 0.5]} />
            <HoneyDrop scale={0.14} position={[-1.3, 0.8, 0.2]} />
          </Slot>
          <Slot show={active === 'almonds'}>
            <Almonds spread={{ count: 26, radius: 1.9, scale: 0.36, seed: 21, height: 1.1 }} animate={a} />
          </Slot>
        </Float>
        <ContactShadows position={[0, -1.9, 0]} opacity={0.4} scale={8} blur={3} far={3} />
      </Suspense>
    </Canvas>
  )
}
