import { motion } from 'framer-motion'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'
import { SketchButton } from '@/components/ui/SketchButton'

export function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: '#050505',
        position: 'relative',
      }}
    >
      {/* Dramatic Signal Red CTA Band (echoing the hero instrument) */}
      <div
        className="dot-grid-red"
        style={{
          backgroundColor: '#ff0000',
          padding: 'clamp(72px, 11vh, 120px) 0',
          color: '#050505',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center flex flex-col items-center"
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: '#050505',
                marginBottom: '14px',
              }}
            >
              GET IN TOUCH
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(44px, 8vw, 96px)',
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                color: '#050505',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              LET&apos;S CONNECT
            </h2>

            <p style={{ fontSize: '16px', fontWeight: 500, color: '#050505', maxWidth: 560, lineHeight: 1.55, marginBottom: '28px' }}>
              OPEN TO: Software Engineering Internships · Systems &amp; Full-Stack Collaborations. Currently a 3rd-year IT student at {PROFILE_INFO.college}. Ready for summer 2026 roles &amp; projects.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href={SOCIAL_LINKS.email}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  background: '#050505',
                  color: '#ff0000',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                SEND AN EMAIL ✉
              </a>

              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  background: 'transparent',
                  color: '#050505',
                  border: '1.5px solid #050505',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                DOWNLOAD RESUME ↗
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Black Contact Console & Footer */}
      <div className="dot-grid-dark" style={{ backgroundColor: '#050505', padding: '56px 0 36px' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            <div className="studio-card" style={{ padding: '24px', background: '#0a0a0a' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '0.14em', marginBottom: '8px' }}>
                EMAIL
              </div>
              <a
                href={SOCIAL_LINKS.email}
                style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', textDecoration: 'none', wordBreak: 'break-all' }}
              >
                {SOCIAL_LINKS.emailRaw}
              </a>
            </div>

            <div className="studio-card" style={{ padding: '24px', background: '#0a0a0a' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '0.14em', marginBottom: '8px' }}>
                PHONE
              </div>
              <a
                href={SOCIAL_LINKS.phone}
                style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', textDecoration: 'none' }}
              >
                {SOCIAL_LINKS.phoneRaw}
              </a>
            </div>

            <div className="studio-card" style={{ padding: '24px', background: '#0a0a0a' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '0.14em', marginBottom: '8px' }}>
                LOCATION
              </div>
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)' }}>
                {PROFILE_INFO.location}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 flex-wrap mb-12">
            <SketchButton variant="default" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </SketchButton>
            <SketchButton variant="default" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </SketchButton>
            <SketchButton variant="default" href={SOCIAL_LINKS.leetcode} target="_blank" rel="noreferrer">
              LeetCode ↗
            </SketchButton>
          </div>

          {/* Footer line */}
          <div
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              paddingTop: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--ink-mid)' }}>
              © 2026 {PROFILE_INFO.fullName} · {PROFILE_INFO.college}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--red)' }}>
              {PROFILE_INFO.location} · 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
