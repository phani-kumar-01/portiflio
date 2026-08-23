import { motion } from 'framer-motion'
import { HeroCanvas } from '../../components/ui/HeroCanvas'

export function HomeSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      style={{
        minHeight: '90vh',
        paddingTop: 'clamp(130px, 20vh, 190px)',
        paddingBottom: 'clamp(60px, 10vh, 110px)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="editorial-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            {/* 1. Metadata Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--accent)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              B.TECH INFORMATION TECHNOLOGY · 3RD YEAR
            </motion.div>

            {/* 2. Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                fontSize: 'clamp(40px, 6vw, 76px)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.06,
                color: 'var(--text-primary)',
                marginBottom: '24px',
              }}
            >
              I build software, AI systems, and creative digital experiences.
            </motion.h1>

            {/* 3. Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              style={{
                fontSize: '18px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '620px',
              }}
            >
              Currently focused on local AI speech and LLM execution, full-stack software development, Linux systems, and 3D creative media.
            </motion.p>

            {/* 4. Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-5 flex-wrap"
            >
              <button
                onClick={scrollToProjects}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#0A0B0F',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 28px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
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
                View Projects
              </button>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 28px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--border-hover)'
                  e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-color)'
                  e.currentTarget.style.backgroundColor = 'var(--bg-surface)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                GitHub ↗
              </a>
            </motion.div>
          </div>

          {/* Right Hero Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <HeroCanvas />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
