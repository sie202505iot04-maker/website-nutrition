import { Environment, Lightformer } from '@react-three/drei'

/** Local studio lighting — no external HDR download. */
export function Studio({ warm = '#F3D9B5' }: { warm?: string }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 6, 5]} angle={0.4} penumbra={1} intensity={60} color={warm} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0001} />
      <directionalLight position={[-5, 2, -3]} intensity={1.4} color="#A4AF96" />
      <pointLight position={[0, -2, 3]} intensity={4} color="#B5733A" distance={8} />
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer form="rect" intensity={3} position={[0, 5, -9]} scale={[10, 10, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={2} rotation-y={Math.PI / 2} position={[-6, 1, -1]} scale={[20, 0.6, 1]} color={warm} />
          <Lightformer form="rect" intensity={1.5} rotation-y={-Math.PI / 2} position={[6, -1, -1]} scale={[20, 0.6, 1]} color="#A4AF96" />
          <Lightformer form="ring" intensity={2} position={[3, 3, 4]} scale={2} color="#ffffff" />
        </group>
      </Environment>
    </>
  )
}
