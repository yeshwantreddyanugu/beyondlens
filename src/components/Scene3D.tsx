import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
function Lens() {
  const g = useRef<Group>(null)
  useFrame(({ pointer }) => { if (g.current) { g.current.rotation.y += (pointer.x * .8 - g.current.rotation.y) * .05; g.current.rotation.x += (-pointer.y * .5 + 1.5 - g.current.rotation.x) * .05 } })
  return (<Float speed={1.2} floatIntensity={.6}><group ref={g}>
    <mesh><cylinderGeometry args={[1.2, 1.2, 1.4, 48]} /><meshStandardMaterial color="#1a1a19" metalness={.9} roughness={.35} /></mesh>
    <mesh position={[0, .72, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.15, .07, 16, 64]} /><meshStandardMaterial color="#b8975a" metalness={1} roughness={.25} /></mesh>
    <mesh position={[0, .74, 0]}><sphereGeometry args={[.95, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#0d1218" metalness={.2} roughness={0} clearcoat={1} transmission={.4} /></mesh>
  </group></Float>)
}
export default function Scene3D() {
  return (<Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: false, powerPreference: 'low-power' }} aria-hidden="true">
    <ambientLight intensity={.5} /><directionalLight position={[3, 4, 5]} intensity={2} color="#f4efe6" /><Lens /></Canvas>)
}
