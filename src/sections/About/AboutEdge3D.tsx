import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function AboutEdge3D() {
  return (
    <div
      style={{
        width: '180px',
        height: '240px',
        position: 'absolute',
        top: '40px',
        right: '-40px',
        zIndex: 5,
        pointerEvents: 'none',
        opacity: 0.9,
      }}
    >
      <Canvas dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 3.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 3, 2]} intensity={1.5} color="#FF7A59" />
        <pointLight position={[-2, -1, 1]} intensity={0.8} color="#FF4FA3" />
        <Journal3D />
      </Canvas>
    </div>
  )
}

function Journal3D() {
  const meshRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.8) * 0.3 + 0.4
      meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.15 + 0.2
      meshRef.current.position.y = Math.sin(t * 1.2) * 0.08
    }
  })

  return (
    <group ref={meshRef}>
      {/* Notebook Cover */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.4, 1.9, 0.12]} />
        <meshStandardMaterial color="#081B4B" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Paper Pages Block */}
      <mesh position={[0.04, 0, 0]}>
        <boxGeometry args={[1.3, 1.8, 0.1]} />
        <meshStandardMaterial color="#FFF7EA" roughness={0.7} />
      </mesh>
      {/* Spine / Bookmark Ribbon */}
      <mesh position={[-0.7, 0, 0]}>
        <boxGeometry args={[0.06, 1.92, 0.13]} />
        <meshStandardMaterial color="#FF4FA3" />
      </mesh>
      {/* Gold Foil Accent */}
      <mesh position={[0, 0.3, 0.07]}>
        <boxGeometry args={[0.6, 0.04, 0.01]} />
        <meshStandardMaterial color="#FFD166" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  )
}
