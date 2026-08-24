import { motion } from 'framer-motion'
import { SketchButton } from '@/components/ui/SketchButton'
import { ArrowRight, CodeDoodle, Star4Point, AsteriskDoodle, TapeStrip } from '@/components/ui/Doodles'
import { SOCIAL_LINKS } from '@/config/socials'

export function HomeSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      style={{
        background: 'var(--paper)',
        minHeight: '92vh',
        paddingTop: 'clamp(120px, 18vh, 180px)',
        paddingBottom: 'clamp(60px, 10vh, 100px)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background ambient doodles */}
      <div style={{ position: 'absolute', top: '15%', right: '8%', opacity: 0.25, pointerEvents: 'none' }} className="anim-float">
        <Star4Point size={28} color="var(--ink)" />
      </div>
      <div style={{ position: 'absolute', bottom: '12%', left: '5%', opacity: 0.2, pointerEvents: 'none' }}>
        <CodeDoodle size={24} color="var(--ink)" />
      </div>
      <div style={{ position: 'absolute', top: '28%', left: '48%', opacity: 0.15, pointerEvents: 'none' }}>
        <AsteriskDoodle size={20} color="var(--ink)" />
      </div>

      <div className="container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Opening page editorial content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* 1. Handwritten greeting & status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center gap-2 mb-3"
            >
              <span className="sketch-tag sketch-tag-yellow font-sketch text-sm">
                ✦ hello world!
              </span>
              <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '15px', color: 'var(--ink-light)' }}>
                B.Tech Information Technology · 3rd Year
              </span>
            </motion.div>

            {/* 2. Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="section-heading"
              style={{
                fontSize: 'clamp(40px, 6.5vw, 76px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.02,
                marginBottom: '20px',
              }}
            >
              I build software, AI systems, and{' '}
              <span style={{ position: 'relative', display: 'inline-block' }}>
                creative digital
                <span
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    left: 0,
                    right: 0,
                    height: '10px',
                    background: 'var(--yellow)',
                    opacity: 0.7,
                    zIndex: -1,
                    transform: 'rotate(-0.8deg)',
                    borderRadius: '2px',
                  }}
                />
              </span>{' '}
              experiences.
            </motion.h1>

            {/* 3. Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{
                fontSize: '17px',
                color: 'var(--ink-mid)',
                lineHeight: 1.7,
                maxWidth: '600px',
                marginBottom: '32px',
                fontFamily: 'var(--font-body)',
              }}
            >
              Currently focused on local AI speech and LLM execution, full-stack software development, Linux systems, and 3D creative media.
            </motion.p>

            {/* 4. Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex items-center gap-4 flex-wrap"
            >
              <SketchButton variant="primary" onClick={scrollToProjects}>
                View Projects →
              </SketchButton>
              <SketchButton variant="default" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </SketchButton>
              <SketchButton variant="default" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </SketchButton>
            </motion.div>
          </div>

          {/* Right Column: Hand-drawn Notebook Code Box (SVG / sketch styling) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div
              style={{
                position: 'relative',
                background: 'var(--white)',
                border: 'var(--border-regular)',
                boxShadow: 'var(--shadow-md)',
                borderRadius: '4px',
                padding: '24px 28px',
                transform: 'rotate(1deg)',
              }}
            >
              {/* Masking tape on top */}
              <div style={{ position: 'absolute', top: -12, left: '35%', zIndex: 10 }}>
                <TapeStrip width={100} height={22} angle={-2} color="rgba(254, 240, 138, 0.9)" />
              </div>

              {/* Notebook Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1.5px dashed var(--ink-light)',
                  paddingBottom: '12px',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', border: '1.5px solid var(--ink)', background: 'var(--paper-2)' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', border: '1.5px solid var(--ink)', background: 'var(--paper-2)' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', border: '1.5px solid var(--ink)', background: 'var(--yellow)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-light)' }}>
                  phani_notebook.py
                </span>
              </div>

              {/* Mock Handwritten Code Lines */}
              <div style={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.8, color: 'var(--ink)' }}>
                <div>
                  <span style={{ color: 'var(--ink-light)' }}># developer setup</span>
                </div>
                <div>
                  <span style={{ fontWeight: 'bold' }}>developer</span> = &#123;
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  <span style={{ color: 'var(--ink-mid)' }}>"name":</span> <span style={{ color: '#0b6623' }}>"Phani Kumar"</span>,
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  <span style={{ color: 'var(--ink-mid)' }}>"stack":</span> [<span style={{ color: '#0b6623' }}>"Python"</span>, <span style={{ color: '#0b6623' }}>"React"</span>, <span style={{ color: '#0b6623' }}>"Java"</span>],
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  <span style={{ color: 'var(--ink-mid)' }}>"passion":</span> <span style={{ color: '#0b6623' }}>"Local AI & Offline LLMs"</span>,
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  <span style={{ color: 'var(--ink-mid)' }}>"status":</span> <span style={{ background: 'var(--yellow)', padding: '1px 6px', borderRadius: '2px', fontWeight: 'bold' }}>"Building daily"</span>
                </div>
                <div>&#125;</div>
                <div style={{ marginTop: '8px' }}>
                  <span style={{ color: 'var(--ink-light)' }}># build, test, refine</span>
                </div>
                <div>
                  <span style={{ fontWeight: 'bold', color: 'var(--ink)' }}>def</span> <span style={{ color: '#0055aa' }}>ship_ideas</span>():
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  <span style={{ color: 'var(--ink)' }}>return</span> <span style={{ fontStyle: 'italic' }}>developer["status"]</span>
                </div>
              </div>

              {/* Corner doodle mark */}
              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '13px', color: 'var(--ink-light)' }}>
                  ✦ offline-first
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
