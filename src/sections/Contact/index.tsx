import { useState } from 'react'
import { motion } from 'framer-motion'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const email = 'phani.dev.contact@gmail.com'

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section
      id="contact"
      style={{
        paddingTop: '50px',
        paddingBottom: '0',
        scrollMarginTop: '100px',
      }}
    >
      <div className="editorial-container">
        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="editorial-card p-8 md:p-12 mb-16"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2
              style={{
                fontSize: 'clamp(34px, 5vw, 56px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              Let's build something together.
            </h2>

            <p style={{ fontSize: '16.5px', color: 'var(--text-secondary)', marginBottom: '28px', lineHeight: 1.7 }}>
              I am actively seeking Software Engineering &amp; Full-Stack Internships for Summer 2026, as well as collaborations in local AI systems and creative media engineering.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 flex-wrap mb-8">
              <a
                href={`mailto:${email}`}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#0A0B0F',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '12px 26px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  transition: 'background-color 0.2s ease, transform 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-hover)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'var(--accent)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Send Email
              </a>

              <button
                onClick={copyToClipboard}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '12px 22px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-color)')}
              >
                {copied ? '✓ Email Copied' : 'Copy Email Address'}
              </button>
            </div>

            <div
              className="flex items-center gap-6 pt-5"
              style={{ borderTop: '1px solid var(--border-color)', fontSize: '13px', color: 'var(--text-muted)' }}
            >
              <span>Rajahmundry, India</span>
              <span>•</span>
              <span>IST (UTC+5:30)</span>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer
          style={{
            padding: '36px 0 56px',
            borderTop: '1px solid var(--border-color)',
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                PHANI<span style={{ color: 'var(--accent)' }}>.</span>
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Build. Learn. Experiment. Repeat. &nbsp;·&nbsp; Rajahmundry, India
              </div>
            </div>

            <div className="flex items-center gap-6" style={{ fontSize: '14px', fontWeight: 500 }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${email}`}
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
