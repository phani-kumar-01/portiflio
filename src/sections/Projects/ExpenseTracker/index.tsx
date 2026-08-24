import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'
import { SketchButton } from '@/components/ui/SketchButton'
import { TapeStrip } from '@/components/ui/Doodles'
import { getAssetUrl } from '@/utils/asset'

const STATS = [
  { value: 'Real-time', label: 'Ledger Engine' },
  { value: 'Java Servlets', label: 'Backend Runtime' },
  { value: 'Chart Analytics', label: 'Visual Aggregation' },
]

const HIGHLIGHTS = [
  'Normalized relational database schema with rigorous foreign key constraints and transactional integrity',
  'Server-side savings projections and dynamic monthly expense summary aggregations',
  'Interactive visual breakdown charts and exportable CSV ledgers for personal auditing',
  'Secure session management, input sanitization, and password hashing algorithms',
]

const TECH = [
  'Java',
  'JSP & Servlets',
  'MySQL',
  'Chart.js',
  'HTML/CSS',
  'XAMPP',
]

export function ExpenseTrackerDetailPage() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        background: 'var(--paper)',
        minHeight: '100vh',
        paddingTop: '110px',
        paddingBottom: 'clamp(80px, 12vh, 120px)',
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 60px)',
        }}
      >
        {/* Back Button */}
        <div style={{ marginBottom: '32px' }}>
          <SketchButton variant="default" onClick={() => navigate('/')} style={{ fontSize: '13px', padding: '6px 14px' }}>
            ← Back to Overview
          </SketchButton>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '36px' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="sketch-tag sketch-tag-filled">
              FULL-STACK DATABASE
            </span>
            <span className="sketch-tag sketch-tag-yellow">
              BUILT
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sketch)',
              fontSize: 'clamp(40px, 7vw, 72px)',
              fontWeight: 700,
              color: 'var(--ink)',
              lineHeight: 1.0,
              margin: '8px 0',
            }}
          >
            EXPENSE TRACKER
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-sketch)',
              fontSize: '20px',
              color: 'var(--ink-light)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              margin: 0,
            }}
          >
            Multi-User Budgeting & Savings Engine
          </p>
        </motion.div>

        {/* Screenshot Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ marginBottom: '40px' }}
        >
          <SketchCard rotate={-0.3} padding="16px" shadow="md">
            <div
              style={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1.5px solid var(--ink)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <img
                src={getAssetUrl('/projects/expense_tracker_preview.png')}
                alt="Expense Tracker Interface"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div style={{ padding: '8px 4px 4px', textAlign: 'center', fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-mid)' }}>
              ✦ Multi-User Personal Finance & Monthly Budgeting Dashboard
            </div>
          </SketchCard>
        </motion.div>

        {/* Stats Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {STATS.map((s, i) => (
            <SketchCard key={i} rotate={i % 2 === 0 ? -0.4 : 0.4} padding="16px" shadow="sm">
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '22px', fontWeight: 700, color: 'var(--ink)' }}>
                {s.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {s.label}
              </div>
            </SketchCard>
          ))}
        </div>

        {/* Deep Dive */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="md" rotate={0.3}>
            <div style={{ position: 'absolute', top: -10, left: 30, zIndex: 2 }}>
              <TapeStrip width={80} height={18} color="rgba(254, 240, 138, 0.9)" />
            </div>

            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
              Financial Tracking & Ledger Isolation
            </h2>

            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75, marginBottom: '16px' }}>
              The Expense Tracker is a database-backed web application providing multi-user personal finance management. Users can record categorical daily transactions, define monthly saving targets, and view immediate visual breakdowns of expenditures across various categories.
            </p>

            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
              The backend handles concurrent user sessions with complete data isolation, calculating real-time budget balances and enabling fast ledger filtering by date ranges and transaction categories.
            </p>
          </SketchCard>
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="sm" rotate={-0.2}>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
              Key Application Features
            </h2>

            <div className="flex flex-col gap-3">
              {HIGHLIGHTS.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span style={{ color: 'var(--yellow-dark)', fontWeight: 'bold', fontSize: '16px', lineHeight: 1.2 }}>
                    ✓
                  </span>
                  <span style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.6 }}>
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </SketchCard>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '44px' }}>
          <h3 style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
            Technologies & Libraries
          </h3>
          <div className="flex flex-wrap gap-2">
            {TECH.map(t => (
              <span
                key={t}
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  padding: '4px 12px',
                  border: '1.5px solid var(--ink)',
                  background: 'var(--white)',
                  borderRadius: '2px',
                  boxShadow: '2px 2px 0px var(--ink)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex items-center justify-between border-t border-[var(--ink)] pt-6 flex-wrap gap-4">
          <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', color: 'var(--ink-light)' }}>
            ✦ Full-Stack Database Series
          </span>
          <SketchButton variant="primary" onClick={() => navigate('/')}>
            ← Back to All Projects
          </SketchButton>
        </div>
      </div>
    </div>
  )
}
