import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function TechnicalCore() {
  const meshRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25
      meshRef.current.rotation.x += delta * 0.15
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.4
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group>
        {/* Outer Wireframe Icosahedron */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[2.2, 1]} />
          <meshBasicMaterial
            color="#6EA8FF"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Inner Tech Core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color="#151820"
            emissive="#6EA8FF"
            emissiveIntensity={0.25}
            roughness={0.3}
            metalness={0.8}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  )
}

export function HeroCanvas() {
  return (
    <div
      style={{
        width: '100%',
        height: '420px',
        position: 'relative',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <TechnicalCore />
      </Canvas>
    </div>
  )
}
