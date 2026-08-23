import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface AudioWaveformProps {
  width?: number
  amplitude?: number
  frequency?: number
  color?: string
  lineCount?: number
}

export function AudioWaveform({
  width = 4,
  amplitude = 0.4,
  frequency = 2,
  color = '#3B82F6',
  lineCount = 80,
}: AudioWaveformProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const positionsRef = useRef(new Float32Array(lineCount * 3))

  // Initialize
  for (let i = 0; i < lineCount; i++) {
    positionsRef.current[i * 3] = (i / (lineCount - 1)) * width - width / 2
    positionsRef.current[i * 3 + 1] = 0
    positionsRef.current[i * 3 + 2] = 0
  }

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pos = positionsRef.current

    for (let i = 0; i < lineCount; i++) {
      pos[i * 3 + 1] = Math.sin(i * 0.3 * frequency + t * 3) * amplitude * Math.abs(Math.sin(t * 0.5 + i * 0.05))
    }

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes.position
      ;(attr as THREE.BufferAttribute).set(pos)
      attr.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positionsRef.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.04} transparent opacity={0.8} />
    </points>
  )
}
