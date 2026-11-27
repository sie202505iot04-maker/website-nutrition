import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float, PerformanceMonitor, AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'
import { Jar, Pouch, Bar, Almonds, OatFlakes } from './objects'
import { Studio } from './Studio'
import { heroScroll, pointer } from './store'

function Rig({ still }: { still: boolean }) {
  const { camera, size } = useThree()
  const group = useRef<THREE.Group>(null)
  const narrow = size.width < 768
  useFrame((_, dt) => {
    const k = 1 - Math.pow(0.002, dt)
    const p = heroScroll.progress
    const tx = still ? 0 : pointer.x * 0.45
    const ty = still ? 0 : pointer.y * 0.25
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (0.2 + ty - p * 0.8 - camera.position.y) * k
    camera.position.z = (narrow ? 8.4 : 7.2) + p * 1.5
    camera.lookAt(0, -p * 0.6, 0)
    if (group.current) {
      group.current.rotation.y += ((still ? 0 : p * 1.2 + pointer.x * 0.12) - group.current.rotation.y) * k
    }
  })
  return <group ref={group}><Products narrow={narrow} still={still} /></group>
}

function Products({ narrow, still }: { narrow: boolean; still: boolean }) {
  const f = still ? 0 : 1
  return (
    <group position={[narrow ? 0.1 : 1.95, narrow ? -0.1 : 0, 0]} scale={narrow ? 0.8 : 0.92}>
      <Float speed={1.4 * f} rotationIntensity={0.25 * f} floatIntensity={0.6 * f}>
        <Jar position={[0.25, -0.05, 0]} rotation={[0.05, -0.25, 0]} />
      </Float>
      <Float speed={1.1 * f} rotationIntensity={0.35 * f} floatIntensity={0.8 * f}>
        <Pouch position={[-1.45, 0.35, -0.9]} rotation={[0, 0.42, -0.06]} />
      </Float>
      <Float speed={1.8 * f} rotationIntensity={0.5 * f} floatIntensity={1 * f}>
        <Bar position={[0.05, -1.05, 1.35]} rotation={[-0.35, -0.4, 0.14]} scale={0.62} />
      </Float>
      <Almonds spread={{ count: 14, radius: 3.2, scale: 0.17, seed: 7, height: 1.3 }} animate={!still} />
      <OatFlakes spread={{ count: 22, radius: 3.6, scale: 0.12, seed: 3, height: 1.6 }} animate={!still} />
      <ContactShadows position={[0, -1.35, 0]} opacity={0.55} scale={9} blur={2.6} far={3} color="#000000" />
    </group>
  )
}

export default function HeroScene({ still = false, active = true }: { still?: boolean; active?: boolean }) {
  const [dpr, setDpr] = useState(1.5)
  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.2, 7.2], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <AdaptiveDpr pixelated={false} />
      <Suspense fallback={null}>
        <Studio />
        <Rig still={still} />
      </Suspense>
    </Canvas>
  )
}
