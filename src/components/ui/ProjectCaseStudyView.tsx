import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SketchCard } from './SketchCard'
import { SketchButton } from './SketchButton'
import { TapeStrip } from './Doodles'
import { ProjectInfo } from '@/config/projects'
import { getAssetUrl } from '@/utils/asset'

interface ProjectCaseStudyViewProps {
  project: ProjectInfo
}

export function ProjectCaseStudyView({ project }: ProjectCaseStudyViewProps) {
  const navigate = useNavigate()
  const { caseStudy } = project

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
          maxWidth: 920,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 60px)',
        }}
      >
        {/* Top Back Navigation */}
        <div style={{ marginBottom: '28px' }}>
          <SketchButton
            variant="default"
            onClick={() => navigate('/')}
            style={{ fontSize: '13px', padding: '6px 14px' }}
          >
            ← Back to Overview
          </SketchButton>
        </div>

        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '32px' }}
        >
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="sketch-tag sketch-tag-filled">
              {project.category}
            </span>
            <span className="sketch-tag sketch-tag-yellow">
              {project.status}
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sketch)',
              fontSize: 'clamp(42px, 7vw, 72px)',
              fontWeight: 700,
              color: 'var(--ink)',
              lineHeight: 1.05,
              margin: '8px 0',
            }}
          >
            {project.name}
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
            {project.tagline}
          </p>
        </motion.div>

        {/* Hero Screenshot Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ marginBottom: '32px' }}
        >
          <SketchCard rotate={-0.3} padding="12px" shadow="lg">
            <div style={{ position: 'absolute', top: -11, right: 30, zIndex: 5 }}>
              <TapeStrip width={90} height={20} angle={-2} color="rgba(254, 240, 138, 0.9)" />
            </div>
            <div
              style={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1.5px solid var(--ink)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <img
                src={getAssetUrl(project.image)}
                alt={`${project.name} Screenshot Showcase`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div style={{ padding: '8px 4px 4px', textAlign: 'center', fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-mid)' }}>
              ✦ Live Application Interface Showcase: {project.name}
            </div>
          </SketchCard>
        </motion.div>

        {/* Honest Architecture Metrics Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '36px',
          }}
        >
          {caseStudy.honestMetrics.map((metric, idx) => (
            <SketchCard key={idx} rotate={idx % 2 === 0 ? -0.4 : 0.4} padding="18px" shadow="sm">
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)' }}>
                {metric.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>
                {metric.label}
              </div>
            </SketchCard>
          ))}
        </div>

        {/* CASE STUDY SECTION 1: Problem & Approach */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="md" rotate={-0.2}>
            <div style={{ position: 'absolute', top: -10, left: 30, zIndex: 2 }}>
              <TapeStrip width={80} height={18} color="rgba(254, 240, 138, 0.9)" />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                01. PROBLEM
              </div>
              <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                What I Wanted to Solve
              </h2>
              <p style={{ fontSize: '15.5px', color: 'var(--ink-mid)', lineHeight: 1.7 }}>
                {caseStudy.problem}
              </p>
            </div>

            <div style={{ borderTop: '1.5px dashed var(--ink-light)', paddingTop: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                02. APPROACH
              </div>
              <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                How I Designed It
              </h2>
              <p style={{ fontSize: '15.5px', color: 'var(--ink-mid)', lineHeight: 1.7 }}>
                {caseStudy.approach}
              </p>
            </div>
          </SketchCard>
        </div>

        {/* CASE STUDY SECTION 2: Architecture Diagram Flow */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="24px" shadow="sm" rotate={0.3}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              03. ARCHITECTURE
            </div>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '14px' }}>
              System Data Flow
            </h2>

            <div
              style={{
                background: 'var(--yellow-bg)',
                border: '1.5px solid var(--ink)',
                borderRadius: '3px',
                padding: '16px 20px',
                fontFamily: 'monospace',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--ink)',
                lineHeight: 1.6,
                boxShadow: '2px 2px 0px var(--ink)',
              }}
            >
              {caseStudy.architecture}
            </div>
          </SketchCard>
        </div>

        {/* CASE STUDY SECTION 3: Built With */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="24px" shadow="sm" rotate={-0.3}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              04. BUILT WITH
            </div>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '14px' }}>
              Technology Stack
            </h2>

            <div className="flex flex-wrap gap-2">
              {caseStudy.builtWith.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    padding: '5px 14px',
                    border: '1.5px solid var(--ink)',
                    background: 'var(--white)',
                    borderRadius: '2px',
                    boxShadow: '2px 2px 0px var(--ink)',
                    color: 'var(--ink)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </SketchCard>
        </div>

        {/* CASE STUDY SECTION 4: Challenges (What Broke & How Fixed) */}
        <div style={{ marginBottom: '32px' }}>
          <SketchCard padding="28px" shadow="md" rotate={0.2}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              05. TECHNICAL CHALLENGES
            </div>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '16px' }}>
              What Broke & How I Solved It
            </h2>

            <div className="flex flex-col gap-4">
              {caseStudy.challenges.map((c, idx) => (
                <div key={idx} style={{ borderLeft: '3px solid var(--yellow-dark)', paddingLeft: '14px' }}>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)', marginBottom: '2px' }}>
                    {c.title}
                  </div>
                  <div style={{ fontSize: '14.5px', color: 'var(--ink-mid)', lineHeight: 1.6 }}>
                    {c.description}
                  </div>
                </div>
              ))}
            </div>
          </SketchCard>
        </div>

        {/* CASE STUDY SECTION 5: What I Learned */}
        <div style={{ marginBottom: '44px' }}>
          <SketchCard padding="28px" shadow="sm" rotate={-0.2}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--yellow-dark)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              06. TAKEAWAYS
            </div>
            <h2 style={{ fontFamily: 'var(--font-sketch)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px' }}>
              What I Learned After Building It
            </h2>
            <p style={{ fontSize: '15.5px', color: 'var(--ink-mid)', lineHeight: 1.7, margin: 0 }}>
              {caseStudy.whatILearned}
            </p>
          </SketchCard>
        </div>

        {/* Repository & Demo Actions Bar */}
        <div className="flex items-center justify-between border-t border-[var(--ink)] pt-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <SketchButton
                variant="yellow"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                View Repository on GitHub ↗
              </SketchButton>
            )}
          </div>

          <SketchButton variant="default" onClick={() => navigate('/')}>
            ← Back to Overview
          </SketchButton>
        </div>
      </div>
    </div>
  )
}
