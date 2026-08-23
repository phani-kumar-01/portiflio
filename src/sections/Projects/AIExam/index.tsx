import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { HolographicPanel } from '@/components/three/HolographicPanel'

const COLOR = '#FF4FA3'
const ACCENT = '#FF8FC7'

function AIExamHeroScene() {
  const groupRef = useRef<THREE.Group>(null)
  const scanRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.2
    if (scanRef.current) {
      scanRef.current.position.x = Math.sin(t * 1.2) * 0.55
      ;(scanRef.current.material as THREE.MeshStandardMaterial).opacity = 0.4 + Math.sin(t * 2) * 0.3
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} color="#071A46" />
      <pointLight position={[0, 4, 2]} intensity={3} color={COLOR} />
      <pointLight position={[-3, 2, 1]} intensity={1.5} color={ACCENT} />
      <FloatingParticles count={80} spread={12} colors={[COLOR, ACCENT, '#9B8CFF']} />

      <group ref={groupRef}>
        {/* Answer papers */}
        {[0, 0.06, 0.12, 0.18].map((y, i) => (
          <mesh key={i} position={[0, y - 0.5, 0]} rotation={[0, i * 0.08, 0]}>
            <boxGeometry args={[1.8, 0.018, 1.3]} />
            <meshStandardMaterial color={i === 3 ? '#fff' : `hsl(0,0%,${85 + i * 3}%)`} roughness={0.7} />
          </mesh>
        ))}

        {/* Scan laser line */}
        <mesh ref={scanRef} position={[0, -0.08, 0.01]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.04, 1.25]} />
          <meshStandardMaterial color={COLOR} emissive={COLOR} emissiveIntensity={2} transparent opacity={0.7} />
        </mesh>

        {/* Camera above */}
        <group position={[0, 1.5, 0]}>
          <mesh>
            <boxGeometry args={[0.25, 0.2, 0.25]} />
            <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.06, 16]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
            <meshStandardMaterial color={COLOR} emissive={COLOR} emissiveIntensity={0.8} />
          </mesh>
        </group>

        {/* Camera stand */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} />
          <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
        </mesh>

        <HolographicPanel position={[-2.5, 0.5, -0.5]} rotation={[0, 0.4, 0]} color={COLOR} width={1.2} height={0.8} />
        <HolographicPanel position={[2.5, 0.3, -0.5]} rotation={[0, -0.4, 0]} color={ACCENT} width={1.2} height={0.8} />
      </group>
    </>
  )
}

const PIPELINE = [
  { step: 'CAPTURE', icon: '📷', desc: 'Overhead camera captures answer sheet in controlled lighting conditions' },
  { step: 'DETECT', icon: '🔍', desc: 'Page-turn detection via computer vision — knows when a new page appears' },
  { step: 'OCR & DESKEW', icon: '📝', desc: 'OpenCV + TrOCR/VLM reads handwritten answers across lined paper grids' },
  { step: 'EVALUATE', icon: '🧠', desc: 'Offline LLM applies rubric scoring, verifying reasoning and math steps' },
  { step: 'REVIEW', icon: '✅', desc: 'Teacher reviews AI marks in split-screen dashboard, overrides as needed' },
  { step: 'EXPORT', icon: '📊', desc: 'Final marks exported — auditable, timestamped, and institution-retained' },
]

export function AIExamDetailPage() {
  return (
    <div style={{ background: '#071A4A', minHeight: '100vh', color: '#FFFFFF' }}>
      {/* Back Button */}
      <div style={{ position: 'fixed', top: '24px', left: '32px', zIndex: 100 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '9999px',
            background: 'rgba(7, 26, 74, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(242, 78, 175, 0.3)',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.15em',
            color: '#FFFFFF',
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          }}
        >
          ← BACK TO OVERVIEW
        </Link>
      </div>

      {/* Hero 3D Scene */}
      <div style={{ height: '70vh', minHeight: '500px', position: 'relative' }}>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.2, 6], fov: 55 }}>
          <AIExamHeroScene />
        </Canvas>

        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            width: '100%',
            padding: '0 20px',
          }}
        >
          <span className="section-badge" style={{ color: COLOR }}>
            02 / PROJECT SHOWCASE
          </span>
          <h1
            style={{
              fontSize: 'clamp(44px, 8vw, 100px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
              margin: '0 0 12px',
              textShadow: '0 8px 32px rgba(7, 26, 74, 0.8)',
            }}
          >
            AI EXAM <span style={{ color: COLOR }}>EVALUATOR</span>
          </h1>
          <p
            style={{
              fontSize: '14px',
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: ACCENT,
              textTransform: 'uppercase',
            }}
          >
            INTELLIGENT HANDWRITTEN EXAM PAPER EVALUATION ENGINE
          </p>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, #071A4A, transparent)',
          }}
        />
      </div>

      {/* Main Content Area */}
      <div className="section-container" style={{ paddingTop: '40px', paddingBottom: '120px' }}>
        {/* Tech Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '50px' }}>
          {['Python', 'Computer Vision', 'OpenCV', 'TrOCR', 'Ollama LLM', 'FastAPI', 'React'].map(t => (
            <span
              key={t}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 700,
                background: 'rgba(242, 78, 175, 0.12)',
                border: '1px solid rgba(242, 78, 175, 0.3)',
                color: ACCENT,
              }}
            >
              {t}
            </span>
          ))}
          <span
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '11px',
              fontWeight: 800,
              color: '#9B8CFF',
              background: 'rgba(155, 140, 255, 0.12)',
              border: '1px solid rgba(155, 140, 255, 0.3)',
            }}
          >
            CONCEPT PROTOTYPE
          </span>
        </div>

        {/* 2-Column Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: '40px', marginBottom: '70px' }}>
          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: COLOR }}>
              THE PROBLEM
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Teachers in universities manually evaluate thousands of handwritten answer sheets per semester. It is mentally exhausting, slow, and prone to fatigue-based grading variances. We proposed an air-gapped system to assist teachers with automated first-pass scoring.
            </p>
          </div>

          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: ACCENT }}>
              THE SOLUTION
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              An overhead camera captures each page. Computer vision detects page flips and deskews the perspective. A vision-language OCR pipeline transcribes handwriting, and a local LLM matches steps against the official marking scheme. The teacher maintains full final control.
            </p>
          </div>
        </div>

        {/* Pipeline Architecture */}
        <div className="glass-dark" style={{ padding: '40px', marginBottom: '70px' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="section-badge" style={{ color: COLOR }}>
              END-TO-END GRADING ARCHITECTURE
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
            {PIPELINE.map((stage, i) => (
              <div
                key={i}
                style={{
                  padding: '24px',
                  background: 'rgba(7, 26, 74, 0.5)',
                  border: `1px solid ${COLOR}22`,
                  borderRadius: '12px',
                  borderTop: `3px solid ${COLOR}`,
                }}
              >
                <p style={{ fontSize: '28px', marginBottom: '10px' }}>{stage.icon}</p>
                <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.12em', color: COLOR, margin: '0 0 8px', textTransform: 'uppercase' }}>
                  {stage.step}
                </p>
                <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.6, margin: 0 }}>
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-4 flex-wrap">
          <Link
            to="/#projects"
            style={{
              padding: '14px 28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #1557C0, #3D82FF)',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(61, 130, 255, 0.3)',
            }}
          >
            ← BROWSE ALL PROJECTS
          </Link>
        </div>
      </div>
    </div>
  )
}
