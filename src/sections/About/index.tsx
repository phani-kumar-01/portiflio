import { motion } from 'framer-motion'

export function AboutSection() {
  return (
    <section id="about" style={{ padding: '120px 0' }}>
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-eyebrow">BACKGROUND</span>
          <h2 className="section-title">About Phani</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Statement & Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-8 flex flex-col gap-6"
          >
            <div className="editorial-card p-8 md:p-10">
              <p
                style={{
                  fontSize: 'clamp(20px, 2.5vw, 26px)',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                  marginBottom: '20px',
                }}
              >
                I am a B.Tech Information Technology student focused on building functional software, on-device AI tools, and creative digital experiences.
              </p>

              <p
                style={{
                  fontSize: '16px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  marginBottom: '16px',
                }}
              >
                I enjoy learning by building real projects, debugging complex edge cases under pressure, and understanding how systems operate beneath abstractions.
              </p>

              <p
                style={{
                  fontSize: '16px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                }}
              >
                My technical work centers around local AI inference (speech recognition & on-device LLMs), full-stack web applications, Linux environments, and 3D visual production.
              </p>
            </div>
          </motion.div>

          {/* Education & Context Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="editorial-card p-6 md:p-8">
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '16px',
                }}
              >
                ACADEMIC & DETAILS
              </div>

              <div className="mb-6">
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  B.Tech Information Technology
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent)', marginBottom: '4px' }}>
                  3rd Year Student (2024–2028)
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Rajahmundry, India
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-6" style={{ borderTop: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                    DEVELOPMENT ENVIRONMENT
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Linux / Arch & Ubuntu
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                    FOCUS AREAS
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Local AI · Web & APIs · 3D Art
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
