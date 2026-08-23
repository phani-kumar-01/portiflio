import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface HolographicPanelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  width?: number
  height?: number
  color?: string
  opacity?: number
  floatAmplitude?: number
  floatSpeed?: number
  lines?: number
}

export function HolographicPanel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 1.4,
  height = 0.9,
  color = '#9B8CFF',
  opacity = 0.55,
  floatAmplitude = 0.08,
  floatSpeed = 0.6,
  lines = 5,
}: HolographicPanelProps) {
  const groupRef = useRef<THREE.Group>(null)
  const baseY = position[1]

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        baseY + Math.sin(clock.getElapsedTime() * floatSpeed) * floatAmplitude
    }
  })

  const linePositions = Array.from({ length: lines }, (_, i) => {
    const y = (i / (lines - 1)) * (height * 0.7) - height * 0.35
    return y
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Glass panel face */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={opacity * 0.18}
          emissive={color}
          emissiveIntensity={0.08}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Border frame — top/bottom */}
      {[-height / 2, height / 2].map((y, i) => (
        <mesh key={`hb-${i}`} position={[0, y, 0.001]}>
          <planeGeometry args={[width, 0.008]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.2}
            transparent
            opacity={opacity * 0.9}
          />
        </mesh>
      ))}

      {/* Border frame — left/right */}
      {[-width / 2, width / 2].map((x, i) => (
        <mesh key={`hv-${i}`} position={[x, 0, 0.001]}>
          <planeGeometry args={[0.008, height]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.2}
            transparent
            opacity={opacity * 0.9}
          />
        </mesh>
      ))}

      {/* Interior scan lines */}
      {linePositions.map((y, i) => (
        <mesh key={`sl-${i}`} position={[0, y, 0.002]}>
          <planeGeometry args={[width * 0.88, 0.003]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            transparent
            opacity={opacity * 0.35}
          />
        </mesh>
      ))}

      {/* Corner accents */}
      {[
        [-width / 2, height / 2],
        [width / 2, height / 2],
        [-width / 2, -height / 2],
        [width / 2, -height / 2],
      ].map(([cx, cy], i) => (
        <mesh key={`ca-${i}`} position={[cx as number, cy as number, 0.003]}>
          <planeGeometry args={[0.06, 0.06]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2}
            transparent
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  )
}
