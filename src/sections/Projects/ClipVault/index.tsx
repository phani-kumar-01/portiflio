import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { HolographicPanel } from '@/components/three/HolographicPanel'

const COLOR = '#9B8CFF'
const ACCENT = '#7047D9'

function ClipVaultHeroScene() {
  const vaultRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (vaultRef.current) {
      vaultRef.current.rotation.y = t * 0.2
      vaultRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh
        mesh.position.y = (mesh.userData.baseY ?? 0) + Math.sin(t * 0.8 + i * 0.9) * 0.12
      })
    }
  })

  const FILES = [
    { pos: [-1.2, 0.4, 0.3], rot: [0.1, 0.3, 0.05], color: COLOR, w: 0.9, h: 0.65 },
    { pos: [1.1, 0.2, 0.2], rot: [-0.05, -0.4, 0.1], color: '#4ade80', w: 0.8, h: 0.58 },
    { pos: [0, 0.8, -0.4], rot: [0, 0.1, -0.05], color: ACCENT, w: 1.0, h: 0.7 },
    { pos: [-0.8, -0.5, 0.5], rot: [0.2, -0.2, 0.08], color: '#FF4FA3', w: 0.75, h: 0.55 },
    { pos: [1.3, -0.3, -0.2], rot: [-0.1, 0.5, 0.12], color: '#FF8A5B', w: 0.85, h: 0.6 },
    { pos: [-0.2, -0.8, -0.6], rot: [0.15, 0.2, -0.05], color: '#3B82F6', w: 0.7, h: 0.5 },
  ]

  return (
    <>
      <ambientLight intensity={0.4} color="#071A46" />
      <pointLight position={[2, 3, 2]} intensity={3} color={COLOR} />
      <pointLight position={[-2, 1, 1]} intensity={1.5} color={ACCENT} />
      <FloatingParticles count={100} spread={12} colors={[COLOR, ACCENT, '#4ade80', '#3B82F6']} />

      <group ref={vaultRef}>
        {FILES.map((f, i) => {
          const ref = (el: THREE.Mesh | null) => { if (el) el.userData.baseY = f.pos[1] }
          return (
            <mesh
              key={i}
              ref={ref}
              position={f.pos as [number, number, number]}
              rotation={f.rot as [number, number, number]}
            >
              <boxGeometry args={[f.w, f.h, 0.02]} />
              <meshStandardMaterial color={f.color} transparent opacity={0.75} emissive={f.color} emissiveIntensity={0.25} />
            </mesh>
          )
        })}
      </group>

      <HolographicPanel position={[-2.8, 0.4, -0.8]} rotation={[0, 0.4, 0]} color={COLOR} width={1.1} height={0.7} />
      <HolographicPanel position={[2.8, 0.2, -0.8]} rotation={[0, -0.4, 0]} color={ACCENT} width={1.1} height={0.7} />
    </>
  )
}

export function ClipVaultDetailPage() {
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
            border: '1px solid rgba(155, 140, 255, 0.3)',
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
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }}>
          <ClipVaultHeroScene />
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
            03 / PROJECT SHOWCASE
          </span>
          <h1
            style={{
              fontSize: 'clamp(48px, 9vw, 110px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
              margin: '0 0 12px',
              textShadow: '0 8px 32px rgba(7, 26, 74, 0.8)',
            }}
          >
            CLIP<span style={{ color: COLOR }}>VAULT</span>
          </h1>
          <p
            style={{
              fontSize: '14px',
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: 'var(--blue-soft)',
              textTransform: 'uppercase',
            }}
          >
            PERSONAL MEDIA CLOUD & FILE INTELLIGENCE SYSTEM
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
          {['Python', 'React', 'FastAPI', 'SQLite', 'FFmpeg', 'Semantic Search', 'Offline-First'].map(t => (
            <span
              key={t}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 700,
                background: 'rgba(155, 140, 255, 0.12)',
                border: '1px solid rgba(155, 140, 255, 0.3)',
                color: '#C4B5FD',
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
              color: '#FF8A5B',
              background: 'rgba(255, 138, 91, 0.12)',
              border: '1px solid rgba(255, 138, 91, 0.3)',
            }}
          >
            IN ACTIVE DEVELOPMENT
          </span>
        </div>

        {/* 2-Column Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: '40px', marginBottom: '70px' }}>
          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: COLOR }}>
              THE CONCEPT
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              A developer-first media repository with automated metadata extraction, video clip chunking, intelligent tagging, and instant full-text transcript search. Built for creators and developers who manage hundreds of gigabytes of media assets.
            </p>
          </div>

          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: ACCENT }}>
              WHY BUILD IT
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Cloud storage providers are expensive, slow for video scrubbing, and track user media. ClipVault keeps all media on local SSD storage, generates fast lightweight proxy streams via FFmpeg, and provides lightning-fast semantic queries without subscriptions.
            </p>
          </div>
        </div>

        {/* Grav Illustration: Semantic Media Extraction */}
        <div className="glass-dark" style={{ padding: '24px', marginBottom: '70px', display: 'flex', justifyContent: 'center', background: '#FFFFFF', borderRadius: '12px' }}>
          <img
            src="/assets/illustrations/grav_semantic_extraction.png"
            alt="Grav putting film into a grinder to extract vector cubes"
            style={{ width: '100%', maxWidth: '800px', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Planned Features */}
        <div className="glass-dark" style={{ padding: '40px', marginBottom: '70px' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="section-badge" style={{ color: COLOR }}>
              PLANNED CAPABILITIES
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
            {[
              { icon: '📁', title: 'Smart Folders', desc: 'AI-assisted automatic organization based on content type and context' },
              { icon: '🔍', title: 'Semantic Search', desc: 'Search by meaning, not just filename — "find the montage with laser transitions"' },
              { icon: '🏷', title: 'Auto-Tagging', desc: 'Local AI reads file content, audio tracks, and tags video segments' },
              { icon: '🔒', title: '100% Offline', desc: 'Everything stays on your machine — zero cloud lock-in or telemetry' },
              { icon: '⚡', title: 'FFmpeg Proxy Engine', desc: 'Instant playback scrubbing on 4K HEVC clips without CPU stutters' },
              { icon: '📷', title: 'Frame OCR', desc: 'Extract on-screen code and text from screenshots automatically' },
            ].map((f, i) => (
              <div
                key={i}
                style={{
                  padding: '24px',
                  background: 'rgba(7, 26, 74, 0.5)',
                  border: `1px solid ${COLOR}22`,
                  borderRadius: '12px',
                }}
              >
                <p style={{ fontSize: '28px', marginBottom: '10px' }}>{f.icon}</p>
                <p style={{ fontSize: '15px', fontWeight: 800, color: '#FFFFFF', margin: '0 0 6px' }}>{f.title}</p>
                <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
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
