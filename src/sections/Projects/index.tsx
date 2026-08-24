import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS_DATA } from '@/config/projects'
import { SketchCard } from '@/components/ui/SketchCard'
import { SketchButton } from '@/components/ui/SketchButton'
import { TapeStrip } from '@/components/ui/Doodles'
import { getAssetUrl } from '@/utils/asset'

const ROTATIONS = [-0.5, 0.4, -0.3, 0.5, -0.4]

export function ProjectsSection() {
  const navigate = useNavigate()

  return (
    <section
      id="projects"
      style={{
        background: 'var(--paper)',
        padding: 'clamp(80px, 12vh, 120px) 0',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '48px' }}
        >
          <div className="section-label">— selected work</div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading">Featured Projects</h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', maxWidth: '420px', margin: 0 }}>
              Real systems, offline AI architectures, and full-stack tools built with intention.
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 500px), 1fr))',
            gap: '32px',
          }}
        >
          {PROJECTS_DATA.map((proj, idx) => {
            const rot = ROTATIONS[idx % ROTATIONS.length]

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <SketchCard
                  rotate={rot}
                  padding="clamp(24px, 3.5vw, 36px)"
                  shadow="md"
                  className="h-full flex flex-col justify-between"
                >
                  {/* Subtle tape at top corner for odd cards */}
                  {idx % 2 === 1 && (
                    <div style={{ position: 'absolute', top: -10, right: 24, zIndex: 5 }}>
                      <TapeStrip width={70} height={18} angle={3} color="rgba(254, 240, 138, 0.9)" />
                    </div>
                  )}

                  <div>
                    {/* Top Status & Category row */}
                    <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--ink-light)',
                          fontFamily: 'var(--font-sketch)',
                        }}
                      >
                        0{idx + 1} / {proj.category}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '2px',
                          border: '1.5px solid var(--ink)',
                          background: proj.status === 'BUILT' ? 'var(--yellow)' : proj.status === 'BUILDING' ? 'var(--yellow-bg)' : 'var(--white)',
                          color: 'var(--ink)',
                        }}
                      >
                        {proj.status}
                      </span>
                    </div>

                    {/* Project Preview Image */}
                    {proj.image && (
                      <div
                        onClick={() => navigate(proj.route)}
                        style={{
                          borderRadius: '4px',
                          overflow: 'hidden',
                          border: '1.5px solid var(--ink)',
                          boxShadow: 'var(--shadow-xs)',
                          marginBottom: '16px',
                          aspectRatio: '16/9',
                          background: 'var(--paper-2)',
                          cursor: 'pointer',
                          position: 'relative',
                        }}
                        className="group"
                      >
                        <img
                          src={getAssetUrl(proj.image)}
                          alt={proj.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease',
                          }}
                          className="group-hover:scale-105"
                        />
                      </div>
                    )}

                    {/* Project Name */}
                    <h3
                      style={{
                        fontFamily: 'var(--font-sketch)',
                        fontSize: 'clamp(26px, 3.2vw, 36px)',
                        fontWeight: 700,
                        color: 'var(--ink)',
                        lineHeight: 1.1,
                        marginBottom: '4px',
                      }}
                    >
                      {proj.name}
                    </h3>

                    {/* Tagline */}
                    <div
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: 'var(--ink-light)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '14px',
                      }}
                    >
                      {proj.tagline}
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '14.5px',
                        color: 'var(--ink-mid)',
                        lineHeight: 1.65,
                        marginBottom: '18px',
                      }}
                    >
                      {proj.desc}
                    </p>

                    {/* Key highlight note */}
                    {proj.highlights && proj.highlights[0] && (
                      <div
                        style={{
                          fontFamily: 'var(--font-sketch)',
                          fontSize: '14px',
                          color: 'var(--ink)',
                          background: 'var(--paper)',
                          borderLeft: '3px solid var(--yellow-dark)',
                          padding: '6px 12px',
                          marginBottom: '18px',
                        }}
                      >
                        ✦ {proj.highlights[0]}
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {proj.tech.map(t => (
                        <span
                          key={t}
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '2px 8px',
                            borderRadius: '2px',
                            border: '1px solid var(--ink)',
                            background: 'var(--white)',
                            color: 'var(--ink)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Divider & Actions */}
                  <div>
                    <div style={{ width: '100%', height: '1.5px', background: 'var(--ink)', marginBottom: '16px' }} />
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <SketchButton
                        variant="primary"
                        onClick={() => navigate(proj.route)}
                        style={{ padding: '8px 18px', fontSize: '13px' }}
                      >
                        Explore Case Study →
                      </SketchButton>

                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            fontFamily: 'var(--font-sketch)',
                            fontSize: '15px',
                            fontWeight: 700,
                            color: 'var(--ink)',
                            textDecoration: 'none',
                            borderBottom: '1.5px dashed var(--ink)',
                          }}
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </SketchCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
