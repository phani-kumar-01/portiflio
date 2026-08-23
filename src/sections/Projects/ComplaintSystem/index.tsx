import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { HolographicPanel } from '@/components/three/HolographicPanel'

const COLOR = '#FF8A5B'
const ACCENT = '#FFB38A'

function ComplaintHeroScene() {
  const campusRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (campusRef.current) {
      campusRef.current.rotation.y = clock.getElapsedTime() * 0.15
    }
  })

  const BUILDINGS = [
    { x: -1.8, z: -0.5, h: 1.4, w: 0.9, d: 0.7, color: COLOR },
    { x: 0, z: -0.8, h: 1.8, w: 1.1, d: 0.8, color: ACCENT },
    { x: 1.8, z: -0.3, h: 1.2, w: 0.85, d: 0.7, color: COLOR },
    { x: -1, z: 0.8, h: 0.9, w: 0.7, d: 0.7, color: '#FF4FA3' },
    { x: 1.2, z: 1.0, h: 1.0, w: 0.75, d: 0.65, color: '#9B8CFF' },
  ]

  return (
    <>
      <ambientLight intensity={0.4} color="#071A4A" />
      <pointLight position={[0, 5, 3]} intensity={3} color={COLOR} />
      <pointLight position={[-3, 2, 1]} intensity={1.5} color={ACCENT} />
      <FloatingParticles count={80} spread={12} colors={[COLOR, ACCENT, '#FF4FA3']} speed={0.15} />

      <group ref={campusRef}>
        {/* Ground plane */}
        <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[8, 8]} />
          <meshStandardMaterial color="#0D1F5C" roughness={0.9} />
        </mesh>

        {BUILDINGS.map((b, i) => (
          <group key={i} position={[b.x, b.h / 2 - 1.1, b.z]}>
            <mesh>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial color="#102B68" emissive={b.color} emissiveIntensity={0.2} roughness={0.7} />
            </mesh>
            {/* Windows */}
            {Array.from({ length: Math.floor(b.h * 2) }).map((_, wi) => (
              <mesh key={wi} position={[0, -b.h / 2 + 0.3 + wi * 0.35, b.d / 2 + 0.005]}>
                <planeGeometry args={[b.w * 0.55, 0.12]} />
                <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.8} transparent opacity={0.7} />
              </mesh>
            ))}
          </group>
        ))}

        <HolographicPanel position={[0, 0.6, 1.8]} rotation={[-0.1, 0, 0]} color={COLOR} width={2.2} height={1.1} lines={4} />
      </group>
    </>
  )
}

const ARCHITECTURE = [
  { role: 'STUDENT PORTAL', desc: 'Submits grievance with category, evidence attachment, and priority tags', icon: '👤' },
  { role: 'ROUTING ENGINE', desc: 'Java servlet rule engine auto-assigns complaint to correct department queue by category', icon: '⚙️' },
  { role: 'DATABASE LAYER', desc: 'Normalized 5-table MySQL schema stores complaints, users, departments, audit logs', icon: '🗄️' },
  { role: 'DEPARTMENT STAFF', desc: 'Reviews assigned complaints, updates status, adds resolution notes', icon: '🏢' },
  { role: 'ADMIN DASHBOARD', desc: 'Full oversight dashboard — aggregate analytics, user management, SLA escalation', icon: '🛡️' },
  { role: 'RESOLUTION & AUDIT', desc: 'Complaint marked resolved, student notified, historical record archived', icon: '✅' },
]

export function ComplaintSystemDetailPage() {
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
            border: '1px solid rgba(255, 138, 91, 0.3)',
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
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2, 7], fov: 55 }}>
          <ComplaintHeroScene />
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
            04 / PROJECT SHOWCASE
          </span>
          <h1
            style={{
              fontSize: 'clamp(36px, 6vw, 84px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.92,
              margin: '0 0 12px',
              textShadow: '0 8px 32px rgba(7, 26, 74, 0.8)',
            }}
          >
            COLLEGE COMPLAINT <span style={{ color: COLOR }}>SYSTEM</span>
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
            3-TIER ENTERPRISE JAVA WEB APPLICATION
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
          {['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Apache Tomcat', 'MVC', 'RBAC Security'].map(t => (
            <span
              key={t}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 700,
                background: 'rgba(255, 138, 91, 0.12)',
                border: '1px solid rgba(255, 138, 91, 0.3)',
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
              color: '#4ADE80',
              background: 'rgba(74, 222, 128, 0.12)',
              border: '1px solid rgba(74, 222, 128, 0.3)',
            }}
          >
            ✓ BUILT & DEPLOYED
          </span>
        </div>

        {/* 2-Column Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: '40px', marginBottom: '70px' }}>
          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: COLOR }}>
              WHY I BUILT IT
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Colleges frequently manage student grievances through chaotic paper forms and untracked emails with zero status visibility. This system replaces that friction with a structured, role-based, auditable, and automated workflow.
            </p>
          </div>

          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: ACCENT }}>
              PRODUCTION ARCHITECTURE
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Deployed directly on Apache Tomcat 9/10 with full SDLC documentation: Level-0/1 DFDs, normalized ER schemas, and UML Use Case diagrams evaluated by department faculty panels.
            </p>
          </div>
        </div>

        {/* Architecture Flow */}
        <div className="glass-dark" style={{ padding: '40px', marginBottom: '70px' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="section-badge" style={{ color: COLOR }}>
              SYSTEM ARCHITECTURE & DISPATCH
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {ARCHITECTURE.map((node, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  padding: '16px 20px',
                  background: 'rgba(7, 26, 74, 0.5)',
                  border: `1px solid ${COLOR}20`,
                  borderRadius: '12px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: `${COLOR}22`,
                    border: `1.5px solid ${COLOR}66`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    flexShrink: 0,
                  }}
                >
                  {node.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.12em', color: COLOR, margin: '0 0 4px', textTransform: 'uppercase' }}>
                    {node.role}
                  </p>
                  <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: 0 }}>
                    {node.desc}
                  </p>
                </div>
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
