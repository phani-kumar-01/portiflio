import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS_DATA } from '@/config/projects'
import { SOCIAL_LINKS } from '@/config/socials'
import { SketchButton } from '@/components/ui/SketchButton'
import { getAssetUrl } from '@/utils/asset'

export function ProjectsSection() {
  const navigate = useNavigate()

  return (
    <section
      id="projects"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#050505',
        padding: 'var(--section-pad) 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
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
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="section-label">SELECTED WORK</div>
            <h2 className="section-heading">
              FEATURED <span className="section-heading-red">PROJECTS</span>
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3">
            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', maxWidth: 420, lineHeight: 1.6 }}>
              Linux kernel tooling, native desktop apps, and full-stack systems backed by real public repositories.
            </p>
            <SketchButton variant="default" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" style={{ padding: '8px 16px', fontSize: '11px' }}>
              All Repositories on GitHub ↗
            </SketchButton>
          </div>
        </motion.div>

        {/* Featured Project Modules: 1 full-width flagship + balanced 2x2 grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {PROJECTS_DATA.map((proj, idx) => {
            const isFeatured = idx === 0
            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`studio-card flex flex-col justify-between overflow-hidden ${isFeatured ? 'lg:col-span-2' : ''}`}
                style={{ background: '#0a0a0a' }}
              >
                <div className={isFeatured ? 'grid grid-cols-1 lg:grid-cols-12 h-full' : ''}>
                  <div className={isFeatured ? 'lg:col-span-7 flex flex-col' : ''}>
                    <div
                      className="flex items-center justify-between gap-3 px-6 py-4"
                      style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--ink-mid)' }}>
                        {proj.category}
                      </span>
                      <span
                        className={proj.status === 'BUILT' ? 'sketch-tag sketch-tag-filled' : 'sketch-tag sketch-tag-yellow'}
                        style={{ fontSize: '9.5px' }}
                      >
                        {isFeatured ? 'FLAGSHIP' : proj.status}
                      </span>
                    </div>

                    {proj.image && (
                      <div
                        onClick={() => navigate(proj.route)}
                        style={{
                          overflow: 'hidden',
                          aspectRatio: isFeatured ? '16/10' : '16/9',
                          background: '#000',
                          cursor: 'pointer',
                          borderBottom: isFeatured ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                          height: isFeatured ? '100%' : undefined,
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
                            transition: 'transform 0.4s ease, filter 0.3s ease',
                            filter: 'contrast(1.06) brightness(0.92)',
                          }}
                          className="group-hover:scale-105 group-hover:brightness-100"
                        />
                      </div>
                    )}
                  </div>

                  <div className={isFeatured ? 'lg:col-span-5 flex flex-col justify-between lg:border-l lg:border-white/10' : ''}>
                    <div style={{ padding: isFeatured ? '32px' : '26px 26px 20px' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: isFeatured ? 'clamp(30px, 3.6vw, 44px)' : 'clamp(26px, 3vw, 34px)',
                          fontWeight: 700,
                          letterSpacing: '-0.02em',
                          color: 'var(--ink)',
                          lineHeight: 1.04,
                          marginBottom: '8px',
                        }}
                      >
                        {proj.name}
                      </h3>

                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          color: 'var(--red)',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          marginBottom: '14px',
                        }}
                      >
                        {proj.tagline}
                      </div>

                      <p style={{ fontSize: '14px', color: 'var(--ink-mid)', lineHeight: 1.65, marginBottom: '18px' }}>
                        {proj.desc}
                      </p>

                      {proj.highlights && proj.highlights[0] && (
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            color: '#e5e5e5',
                            borderLeft: '2px solid var(--red)',
                            paddingLeft: '12px',
                            marginBottom: '20px',
                          }}
                        >
                          {proj.highlights[0]}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {proj.tech.map((t) => (
                          <span key={t} className="sketch-tag" style={{ fontSize: '10px' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between gap-3 flex-wrap"
                      style={{
                        padding: isFeatured ? '20px 32px' : '18px 26px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        background: '#080808',
                      }}
                    >
                      <SketchButton
                        variant="primary"
                        onClick={() => navigate(proj.route)}
                        style={{ padding: '9px 18px', fontSize: '11px' }}
                      >
                        Explore Case Study →
                      </SketchButton>

                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11.5px',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--ink)',
                            textDecoration: 'none',
                            borderBottom: '1px solid var(--red)',
                            paddingBottom: '2px',
                          }}
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
