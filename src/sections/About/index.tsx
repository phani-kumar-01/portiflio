import { motion } from 'framer-motion'
import { getAssetUrl } from '@/utils/asset'
import { PROFILE_INFO } from '@/config/socials'

const WHAT_I_CARE_ABOUT = [
  'Building real projects instead of just studying theory',
  'Understanding systems under the hood (OS, memory, I/O)',
  'Making software practical and offline-first',
  'Learning deeply through hands-on debugging',
  'Keeping creative work (3D/media) alongside engineering',
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#080808',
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
          style={{ marginBottom: '48px' }}
        >
          <div className="section-label">PROFILE</div>
          <h2 className="section-heading">
            ABOUT <span className="section-heading-red">PHANI</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio & Principles (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 flex flex-col gap-6"
          >
            <div className="studio-card" style={{ padding: 'clamp(28px, 4vw, 44px)', background: '#0b0b0b' }}>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(22px, 2.5vw, 30px)',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  lineHeight: 1.32,
                  marginBottom: '22px',
                  letterSpacing: '-0.015em',
                }}
              >
                I am a B.Tech Information Technology student focused on building Linux systems, native desktop utilities, and full-stack web applications.
              </p>

              <p style={{ fontSize: '15.5px', color: 'var(--ink-mid)', lineHeight: 1.75, marginBottom: '16px' }}>
                I enjoy learning by building real projects, debugging complex edge cases under pressure, and understanding how systems operate beneath abstractions.
              </p>

              <p style={{ fontSize: '15.5px', color: 'var(--ink-mid)', lineHeight: 1.75 }}>
                My technical work centers around Linux kernel &amp; hardware tooling (C/C++), native desktop apps (Qt 6 / QML), full-stack web platforms (TypeScript &amp; Java), and 3D visual production.
              </p>
            </div>

            <div className="studio-card" style={{ padding: '28px 32px', background: '#0b0b0b' }}>
              <div className="section-label" style={{ marginBottom: '18px' }}>
                // WHAT I CARE ABOUT
              </div>
              <ul className="flex flex-col gap-3 m-0 p-0" style={{ listStyle: 'none' }}>
                {WHAT_I_CARE_ABOUT.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3"
                    style={{
                      paddingBottom: idx < WHAT_I_CARE_ABOUT.length - 1 ? '12px' : 0,
                      borderBottom: idx < WHAT_I_CARE_ABOUT.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', marginTop: 8, flexShrink: 0 }} />
                    <span style={{ fontSize: '15px', color: 'var(--ink)', fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Portrait & Academic Spec Sidebar (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="studio-card" style={{ padding: '12px', background: '#0b0b0b' }}>
              <div
                style={{
                  borderRadius: '4px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 0, 0, 0.35)',
                  background: '#000',
                  marginBottom: '12px',
                }}
              >
                <img
                  src={getAssetUrl('/assets/profile/phani_avatar.png')}
                  alt="Phani Kumar - Developer Portrait"
                  style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover', filter: 'contrast(1.06)' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.1em' }}>
                  PHANI @ WORKSPACE
                </span>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red)' }} className="anim-pulse-red" />
              </div>
            </div>

            <div className="studio-card" style={{ padding: '24px', background: '#0b0b0b' }}>
              <div className="section-label" style={{ marginBottom: '14px' }}>
                ACADEMIC PROFILE
              </div>

              <div style={{ marginBottom: '18px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--ink-light)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                  {PROFILE_INFO.fullName}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                  {PROFILE_INFO.degree}
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--red)', marginBottom: '4px' }}>
                  {PROFILE_INFO.college}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-mid)' }}>
                  Batch {PROFILE_INFO.batch} · India
                </div>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }} className="flex flex-col gap-4">
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-light)', letterSpacing: '0.12em', marginBottom: '4px' }}>
                    DEVELOPMENT ENVIRONMENT
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)' }}>
                    Linux / Arch &amp; Ubuntu
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--ink-light)', letterSpacing: '0.12em', marginBottom: '4px' }}>
                    PRIMARY INTERESTS
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)' }}>
                    Linux Systems &amp; Drivers · Full-Stack Web · Native Desktop Apps
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
