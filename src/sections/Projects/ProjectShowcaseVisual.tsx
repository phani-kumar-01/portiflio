import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { AudioWaveform } from '@/components/three/AudioWaveform'

interface VisualProps {
  projectId: string
  color: string
  accent: string
}

export function ProjectShowcaseVisual({ projectId, color, accent }: VisualProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at center, rgba(13, 42, 104, 0.7) 0%, rgba(6, 20, 59, 0.95) 100%)',
        border: `1px solid ${color}35`,
        boxShadow: `0 20px 60px rgba(6, 20, 59, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
      }}
    >
      {/* 3D Canvas Layer */}
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 4.5], fov: 48 }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 3, 3]} intensity={2} color={color} />
        <pointLight position={[-3, -2, 2]} intensity={1.5} color={accent} />

        {projectId === 'vaani' && <VaaniScene color={color} accent={accent} />}
        {projectId === 'ai-exam' && <AIExamScene color={color} accent={accent} />}
        {projectId === 'clipvault' && <ClipVaultScene color={color} accent={accent} />}
        {projectId === 'complaint-system' && <ComplaintScene color={color} accent={accent} />}
        {projectId === 'expense-tracker' && <ExpenseScene color={color} accent={accent} />}

        <FloatingParticles count={40} spread={6} colors={[color, accent, '#FFFFFF']} minSize={0.02} maxSize={0.06} />
      </Canvas>

      {/* Atmospheric Vignette Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, transparent 40%, rgba(6, 20, 59, 0.6) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

function VaaniScene({ color, accent }: { color: string; accent: string }) {
  const micRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (micRef.current) {
      micRef.current.rotation.y = Math.sin(t * 0.8) * 0.25
      micRef.current.position.y = Math.sin(t * 1.5) * 0.08
    }
  })

  return (
    <group ref={micRef}>
      {/* 3D Microphone Body */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.8, 24]} />
        <meshStandardMaterial color="#081B4B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Mic Grille with Emissive Glow */}
      <mesh position={[0, 0.45, 0]}>
        <capsuleGeometry args={[0.24, 0.4, 16, 24]} />
        <meshStandardMaterial
          color="#06143B"
          emissive={color}
          emissiveIntensity={0.6}
          wireframe
        />
      </mesh>
      {/* Glowing Pulsing Core */}
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} />
      </mesh>
      {/* Audio Waveform Ring */}
      <group position={[0, -0.6, 0]}>
        <AudioWaveform color={color} lineCount={28} width={2.4} />
      </group>
    </group>
  )
}

function AIExamScene({ color, accent }: { color: string; accent: string }) {
  const paperRef = useRef<THREE.Group>(null)
  const beamRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (paperRef.current) {
      paperRef.current.rotation.y = Math.sin(t * 0.6) * 0.2
      paperRef.current.rotation.x = -0.3 + Math.sin(t * 0.8) * 0.08
    }
    if (beamRef.current) {
      beamRef.current.position.y = Math.sin(t * 2) * 0.8
    }
  })

  return (
    <group ref={paperRef}>
      {/* Exam Paper Sheet */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 2.4, 0.02]} />
        <meshStandardMaterial color="#FFF7EA" roughness={0.6} />
      </mesh>
      {/* Paper Header Strip */}
      <mesh position={[0, 0.9, 0.02]}>
        <boxGeometry args={[1.5, 0.2, 0.01]} />
        <meshStandardMaterial color="#081B4B" />
      </mesh>
      {/* Ruled Lines */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((y, i) => (
        <mesh key={i} position={[0, y, 0.02]}>
          <boxGeometry args={[1.5, 0.02, 0.005]} />
          <meshStandardMaterial color="#B9C8E8" />
        </mesh>
      ))}
      {/* Red / Pink Grade Stamp */}
      <mesh position={[0.5, 0.7, 0.03]} rotation={[0, 0, -0.2]}>
        <ringGeometry args={[0.2, 0.24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>
      {/* Scanning Laser Beam */}
      <mesh ref={beamRef} position={[0, 0, 0.06]}>
        <boxGeometry args={[2.1, 0.04, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

function ClipVaultScene({ color, accent }: { color: string; accent: string }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.25
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Cloud / Storage Node */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.6, 2]} />
        <meshStandardMaterial color="#081B4B" emissive={color} emissiveIntensity={0.6} wireframe />
      </mesh>
      {/* Orbiting Media Cards */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, i) => {
        const x = Math.cos(angle) * 1.5
        const z = Math.sin(angle) * 1.5
        return (
          <group key={i} position={[x, (i - 1) * 0.3, z]}>
            <mesh>
              <boxGeometry args={[0.8, 0.55, 0.03]} />
              <meshStandardMaterial color="#0D2A68" emissive={accent} emissiveIntensity={0.3} roughness={0.3} />
            </mesh>
            {/* Play triangle */}
            <mesh position={[0, 0, 0.025]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.1, 0.16, 3]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function ComplaintScene({ color, accent }: { color: string; accent: string }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = 0.6 + Math.sin(t * 0.5) * 0.15
    }
  })

  return (
    <group ref={groupRef} rotation={[0.4, 0.6, 0]}>
      {/* Miniature Isometric Campus Buildings */}
      {/* Main Admin Building */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.0, 0.8]} />
        <meshStandardMaterial color="#081B4B" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Roof structure */}
      <mesh position={[0, 0.65, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.7, 0.35, 4]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      {/* Side Wing */}
      <mesh position={[-0.9, -0.15, 0.2]}>
        <boxGeometry args={[0.6, 0.7, 0.6]} />
        <meshStandardMaterial color="#0D2A68" roughness={0.4} />
      </mesh>
      {/* Routing Glowing Line */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.04, 32]} />
        <meshStandardMaterial color="#06143B" emissive={accent} emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

function ExpenseScene({ color, accent }: { color: string; accent: string }) {
  const barsRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (barsRef.current) {
      barsRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh
        mesh.scale.y = 0.5 + Math.sin(t * 2 + i * 0.8) * 0.35
      })
    }
  })

  return (
    <group position={[0, -0.4, 0]} rotation={[0.2, -0.3, 0]}>
      {/* 3D Financial Bar Charts */}
      <group ref={barsRef}>
        {[-0.9, -0.45, 0, 0.45, 0.9].map((x, i) => {
          const heights = [0.8, 1.4, 1.9, 1.2, 1.6]
          return (
            <mesh key={i} position={[x, heights[i] / 2, 0]}>
              <boxGeometry args={[0.3, heights[i], 0.3]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? color : accent}
                emissive={i % 2 === 0 ? color : accent}
                emissiveIntensity={0.5}
                roughness={0.2}
              />
            </mesh>
          )
        })}
      </group>
      {/* Platform */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[2.4, 0.08, 0.9]} />
        <meshStandardMaterial color="#06143B" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}
