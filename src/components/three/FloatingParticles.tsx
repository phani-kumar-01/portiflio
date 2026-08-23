import { useMemo } from 'react'
import * as THREE from 'three'

interface FloatingParticlesProps {
  count?: number
  spread?: number
  colors?: string[]
  minSize?: number
  maxSize?: number
  speed?: number
}

export function FloatingParticles({
  count = 200,
  spread = 20,
  colors = ['#3B82F6', '#9B8CFF', '#FF4FA3', '#FF8A5B'],
  minSize = 0.02,
  maxSize = 0.06,
}: FloatingParticlesProps) {
  const { positions, colorArray, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colorArray = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const threeColors = colors.map(c => new THREE.Color(c))

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5

      const c = threeColors[Math.floor(Math.random() * threeColors.length)]
      colorArray[i * 3] = c.r
      colorArray[i * 3 + 1] = c.g
      colorArray[i * 3 + 2] = c.b

      sizes[i] = minSize + Math.random() * (maxSize - minSize)
    }

    return { positions, colorArray, sizes }
  }, [count, spread, colors, minSize, maxSize])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colorArray, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.8}
        size={0.04}
        depthWrite={false}
      />
    </points>
  )
}
