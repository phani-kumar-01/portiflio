import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SketchButton } from './SketchButton'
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
      className="dot-grid-dark"
      style={{
        backgroundColor: '#050505',
        minHeight: '100vh',
        paddingTop: '110px',
        paddingBottom: 'clamp(80px, 12vh, 120px)',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Back button */}
        <div style={{ marginBottom: '32px' }}>
          <SketchButton variant="default" onClick={() => navigate('/')}>
            ← Back to Overview
          </SketchButton>
        </div>

        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '36px' }}
        >
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="sketch-tag sketch-tag-filled">{project.category}</span>
            <span className="sketch-tag sketch-tag-yellow">{project.status}</span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 7vw, 76px)',
              fontWeight: 700,
              color: 'var(--ink)',
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              marginBottom: '12px',
            }}
          >
            {project.name}
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'var(--red)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            {project.tagline}
          </p>
        </motion.div>

        {/* Hero Screenshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="studio-card overflow-hidden"
          style={{ padding: '12px', marginBottom: '32px', background: '#0a0a0a' }}
        >
          <div style={{ borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255,0,0,0.3)' }}>
            <img
              src={getAssetUrl(project.image)}
              alt={`${project.name} Screenshot Showcase`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <div
            style={{
              padding: '10px 4px 2px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--ink-light)',
              textAlign: 'center',
              letterSpacing: '0.08em',
            }}
          >
            INTERFACE SHOWCASE // {project.name}
          </div>
        </motion.div>

        {/* Metrics Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {caseStudy.honestMetrics.map((metric, idx) => (
            <div key={idx} className="studio-card" style={{ padding: '20px', background: '#0a0a0a' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--red)' }}>
                {metric.value}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* 01 & 02 Problem / Approach */}
        <div className="studio-card" style={{ padding: '32px', marginBottom: '24px', background: '#0a0a0a' }}>
          <div style={{ marginBottom: '24px' }}>
            <div className="section-label">PROBLEM</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
              What I Wanted to Solve
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
              {caseStudy.problem}
            </p>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
            <div className="section-label">APPROACH</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
              How I Designed It
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
              {caseStudy.approach}
            </p>
          </div>
        </div>

        {/* 03 Architecture */}
        <div className="studio-card" style={{ padding: '28px', marginBottom: '24px', background: '#0a0a0a' }}>
          <div className="section-label">ARCHITECTURE</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '14px' }}>
            System Data Flow
          </h2>
          <div
            style={{
              background: '#110606',
              border: '1px solid rgba(255, 0, 0, 0.45)',
              borderRadius: '4px',
              padding: '18px 20px',
              fontFamily: 'var(--font-mono)',
              fontSize: '13.5px',
              color: '#f5f5f5',
              lineHeight: 1.65,
            }}
          >
            {caseStudy.architecture}
          </div>
        </div>

        {/* 04 Built With */}
        <div className="studio-card" style={{ padding: '28px', marginBottom: '24px', background: '#0a0a0a' }}>
          <div className="section-label">BUILT WITH</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '14px' }}>
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {caseStudy.builtWith.map((tech, idx) => (
              <span key={idx} className="sketch-tag sketch-tag-yellow" style={{ fontSize: '11.5px', padding: '5px 12px' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 05 Challenges */}
        <div className="studio-card" style={{ padding: '28px', marginBottom: '24px', background: '#0a0a0a' }}>
          <div className="section-label">TECHNICAL CHALLENGES</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '18px' }}>
            What Broke &amp; How I Solved It
          </h2>
          <div className="flex flex-col gap-5">
            {caseStudy.challenges.map((c, idx) => (
              <div key={idx} style={{ borderLeft: '2px solid var(--red)', paddingLeft: '16px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                  {c.title}
                </div>
                <div style={{ fontSize: '14.5px', color: 'var(--ink-mid)', lineHeight: 1.65 }}>
                  {c.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 06 Takeaways */}
        <div className="studio-card" style={{ padding: '28px', marginBottom: '40px', background: '#0a0a0a' }}>
          <div className="section-label">TAKEAWAYS</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px' }}>
            What I Learned After Building It
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
            {caseStudy.whatILearned}
          </p>
        </div>

        {/* Footer Actions */}
        <div
          className="flex items-center justify-between flex-wrap gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '28px' }}
        >
          {project.githubUrl && (
            <SketchButton variant="primary" href={project.githubUrl} target="_blank" rel="noreferrer">
              View Repository on GitHub ↗
            </SketchButton>
          )}
          <SketchButton variant="default" onClick={() => navigate('/')}>
            ← Back to Overview
          </SketchButton>
        </div>
      </div>
    </div>
  )
}
