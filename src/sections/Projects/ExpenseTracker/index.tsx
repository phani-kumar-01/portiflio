import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FloatingParticles } from '@/components/three/FloatingParticles'
import { HolographicPanel } from '@/components/three/HolographicPanel'

const COLOR = '#4ade80'
const ACCENT = '#22c55e'

function ExpenseHeroScene() {
  const barsRef = useRef<THREE.Group>(null)
  const lineRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (barsRef.current) {
      barsRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh
        const targetH = 0.4 + Math.abs(Math.sin(t * 0.8 + i * 0.7)) * 1.4
        mesh.scale.y += (targetH - mesh.scale.y) * 0.05
        mesh.position.y = mesh.scale.y * 0.4 - 1
      })
    }
    if (lineRef.current) {
      lineRef.current.rotation.y = t * 0.2
    }
  })

  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']
  const BAR_COLORS = [COLOR, ACCENT, COLOR, '#3B82F6', COLOR, ACCENT]

  return (
    <>
      <ambientLight intensity={0.4} color="#071A4A" />
      <pointLight position={[0, 4, 3]} intensity={3} color={COLOR} />
      <pointLight position={[-2, 2, 1]} intensity={1.5} color={ACCENT} />
      <FloatingParticles count={80} spread={12} colors={[COLOR, ACCENT, '#3B82F6']} speed={0.15} />

      <group ref={lineRef}>
        {/* Base plane */}
        <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6, 3]} />
          <meshStandardMaterial color="#0D1F5C" roughness={0.9} transparent opacity={0.5} />
        </mesh>

        {/* Grid lines */}
        {[0, 0.4, 0.8, 1.2].map((y, i) => (
          <mesh key={i} position={[0, y - 1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[6, 0.008]} />
            <meshStandardMaterial color={COLOR} emissive={COLOR} emissiveIntensity={0.4} transparent opacity={0.2} />
          </mesh>
        ))}

        {/* Bar chart */}
        <group ref={barsRef}>
          {MONTHS.map((_, i) => (
            <mesh key={i} position={[-1.8 + i * 0.72, 0, 0]}>
              <boxGeometry args={[0.45, 1, 0.3]} />
              <meshStandardMaterial color={BAR_COLORS[i]} emissive={BAR_COLORS[i]} emissiveIntensity={0.3} transparent opacity={0.9} />
            </mesh>
          ))}
        </group>

        {/* Floating numbers */}
        {['₹1,240', '₹980', '₹1,560', '₹720', '₹1,100', '₹890'].map((n, i) => (
          <mesh key={n} position={[-1.8 + i * 0.72, 1, 0]}>
            <planeGeometry args={[0.4, 0.12]} />
            <meshStandardMaterial color={COLOR} emissive={COLOR} emissiveIntensity={0.5} transparent opacity={0.6} />
          </mesh>
        ))}

        <HolographicPanel position={[2.5, 0.3, -0.5]} rotation={[0, -0.4, 0]} color={COLOR} width={1.1} height={0.8} />
        <HolographicPanel position={[-2.5, 0.1, -0.5]} rotation={[0, 0.4, 0]} color={ACCENT} width={1.1} height={0.8} />
      </group>
    </>
  )
}

const FLOW = [
  { step: 'AUTH & LOGIN', icon: '🔑', desc: 'Session-based authentication — employees and admin have isolated access scopes' },
  { step: 'LOG TRANSACTIONS', icon: '📝', desc: 'Category-based expense logging with date, amount, recipient and receipt attachments' },
  { step: 'COMPUTE METRICS', icon: '💰', desc: 'Server-side: Income − SUM(Expenses) per month via JDBC ResultSet aggregation' },
  { step: 'VISUAL REPORTS', icon: '📊', desc: 'Monthly breakdown view using SQL GROUP BY + SUM aggregates' },
  { step: 'ADMIN OVERVIEW', icon: '🛡️', desc: 'SQL VIEW with aggregate data — per-user spending without exposing raw private records' },
]

export function ExpenseTrackerDetailPage() {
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
            border: '1px solid rgba(74, 222, 128, 0.3)',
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
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1, 7], fov: 55 }}>
          <ExpenseHeroScene />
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
            05 / PROJECT SHOWCASE
          </span>
          <h1
            style={{
              fontSize: 'clamp(40px, 7vw, 92px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.92,
              margin: '0 0 12px',
              textShadow: '0 8px 32px rgba(7, 26, 74, 0.8)',
            }}
          >
            SMART EXPENSE <span style={{ color: COLOR }}>TRACKER</span>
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
            MULTI-USER FINANCIAL LEDGER & SAVINGS ENGINE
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
          {['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'XAMPP', 'Apache Tomcat', 'Chart.js'].map(t => (
            <span
              key={t}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 700,
                background: 'rgba(74, 222, 128, 0.12)',
                border: '1px solid rgba(74, 222, 128, 0.3)',
                color: COLOR,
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
            ✓ BUILT & TESTED
          </span>
        </div>

        {/* 2-Column Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: '40px', marginBottom: '70px' }}>
          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: COLOR }}>
              THE GOAL
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              A practical multi-user financial tracking system with strict role separation. Users record daily transactions, and net savings are computed server-side via SQL aggregate operations for tamper-proof accuracy.
            </p>
          </div>

          <div className="glass-dark" style={{ padding: '36px' }}>
            <span className="section-badge" style={{ color: ACCENT }}>
              DATABASE DESIGN & INTEGRITY
            </span>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>
              Normalized 4-table schema with full foreign-key constraints. Admin reporting via SQL VIEW with GROUP BY / SUM — access boundaries enforced at the database query layer.
            </p>
          </div>
        </div>

        {/* Application Flow */}
        <div className="glass-dark" style={{ padding: '40px', marginBottom: '70px' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="section-badge" style={{ color: COLOR }}>
              APPLICATION FLOW
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
            {FLOW.map((f, i) => (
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
                <p style={{ fontSize: '28px', marginBottom: '10px' }}>{f.icon}</p>
                <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.12em', color: COLOR, margin: '0 0 8px', textTransform: 'uppercase' }}>
                  {f.step}
                </p>
                <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.6, margin: 0 }}>
                  {f.desc}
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
