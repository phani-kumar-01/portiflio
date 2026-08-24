import { motion } from 'framer-motion'
import { SketchButton } from '@/components/ui/SketchButton'
import { SketchCard } from '@/components/ui/SketchCard'
import { CodeDoodle, Star4Point, AsteriskDoodle, TapeStrip } from '@/components/ui/Doodles'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'

const CURRENTLY_BUILDING = [
  {
    title: 'VAANI',
    desc: 'Local AI voice pipeline (whisper + Ollama + Piper)',
    tag: 'AI & VOICE',
  },
  {
    title: 'FULL-STACK',
    desc: 'Java + Spring Boot / Servlets applications',
    tag: 'BACKEND',
  },
  {
    title: 'SYSTEMS',
    desc: 'Linux automation & dev environments',
    tag: 'LINUX',
  },
  {
    title: 'CREATIVE',
    desc: 'Blender 3D & motion design projects',
    tag: 'MEDIA',
  },
]

const ENGINEERING_HIGHLIGHTS = [
  {
    title: 'Offline AI Systems',
    detail: 'Built 100% air-gapped CPU-based speech + LLM pipeline',
    tag: 'AI / STT',
  },
  {
    title: 'Full Stack Engineering',
    detail: 'Java, React, FastAPI multi-tier web applications',
    tag: 'WEB',
  },
  {
    title: 'Systems & Tooling',
    detail: 'Linux environments, bash scripting & dev tooling',
    tag: 'SYSTEMS',
  },
  {
    title: 'Creative Media',
    detail: '3D modeling, motion graphics & video editing',
    tag: 'CREATIVE',
  },
]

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
        paddingTop: 'clamp(110px, 16vh, 160px)',
        paddingBottom: 'clamp(60px, 10vh, 100px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background ambient doodles */}
      <div style={{ position: 'absolute', top: '12%', right: '8%', opacity: 0.25, pointerEvents: 'none' }} className="anim-float">
        <Star4Point size={28} color="var(--ink)" />
      </div>
      <div style={{ position: 'absolute', bottom: '8%', left: '4%', opacity: 0.2, pointerEvents: 'none' }}>
        <CodeDoodle size={24} color="var(--ink)" />
      </div>
      <div style={{ position: 'absolute', top: '24%', left: '48%', opacity: 0.15, pointerEvents: 'none' }}>
        <AsteriskDoodle size={20} color="var(--ink)" />
      </div>

      <div className="container w-full">
        {/* Availability / Internship Banner */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '20px' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 14px',
              background: 'var(--yellow-bg)',
              border: '1.5px solid var(--ink)',
              borderRadius: '3px',
              fontSize: '12.5px',
              fontWeight: 700,
              color: 'var(--ink)',
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
            <span>OPEN TO:</span>
            <span style={{ color: 'var(--ink-mid)' }}>Software Engineering Internships · AI / Full-Stack Collaborations</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column: Opening page editorial content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* 1. Handwritten greeting & status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center gap-2 mb-3 flex-wrap"
            >
              <span className="sketch-tag sketch-tag-yellow font-sketch text-sm">
                ✦ hello world!
              </span>
              <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', color: 'var(--ink-light)' }}>
                {PROFILE_INFO.college} · {PROFILE_INFO.batch}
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
              Currently focused on local AI speech pipelines, full-stack software development (Java & Python), Linux automation, and creative media.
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
              <SketchButton variant="yellow" href={SOCIAL_LINKS.resume} target="_blank" rel="noreferrer">
                📄 Resume ↗
              </SketchButton>
              <SketchButton variant="default" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </SketchButton>
            </motion.div>
          </div>

          {/* Right Column: Hand-drawn Notebook Code Box */}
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
              <div style={{ position: 'absolute', top: -12, left: '35%', zIndex: 10 }}>
                <TapeStrip width={100} height={22} angle={-2} color="rgba(254, 240, 138, 0.9)" />
              </div>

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

              <div style={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.8, color: 'var(--ink)' }}>
                <div><span style={{ color: 'var(--ink-light)' }}># 3rd-year IT student developer</span></div>
                <div><span style={{ fontWeight: 'bold' }}>developer</span> = &#123;</div>
                <div style={{ paddingLeft: '16px' }}><span style={{ color: 'var(--ink-mid)' }}>"name":</span> <span style={{ color: '#0b6623' }}>"Phani Kumar"</span>,</div>
                <div style={{ paddingLeft: '16px' }}><span style={{ color: 'var(--ink-mid)' }}>"stack":</span> [<span style={{ color: '#0b6623' }}>"Python"</span>, <span style={{ color: '#0b6623' }}>"Java"</span>, <span style={{ color: '#0b6623' }}>"React"</span>],</div>
                <div style={{ paddingLeft: '16px' }}><span style={{ color: 'var(--ink-mid)' }}>"focus":</span> <span style={{ color: '#0b6623' }}>"Local AI & Full-Stack Systems"</span>,</div>
                <div style={{ paddingLeft: '16px' }}><span style={{ color: 'var(--ink-mid)' }}>"status":</span> <span style={{ background: 'var(--yellow)', padding: '1px 6px', borderRadius: '2px', fontWeight: 'bold' }}>"Building Daily"</span></div>
                <div>&#125;</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 5. "Currently Building" Section Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginTop: '24px', marginBottom: '40px' }}
        >
          <div className="section-label">— CURRENTLY BUILDING</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
            {CURRENTLY_BUILDING.map((item, idx) => (
              <SketchCard key={idx} padding="16px" shadow="sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="sketch-tag sketch-tag-yellow">{item.tag}</span>
                  <span style={{ fontSize: '10px', color: 'var(--ink-light)', textTransform: 'uppercase' }}>Active</span>
                </div>
                <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)', marginTop: '4px' }}>
                  {item.desc}
                </div>
              </SketchCard>
            ))}
          </div>
        </motion.div>

        {/* 6. Engineering Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="section-label">— ENGINEERING HIGHLIGHTS</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
            {ENGINEERING_HIGHLIGHTS.map((item, idx) => (
              <SketchCard key={idx} padding="16px" shadow="sm">
                <div className="sketch-tag sketch-tag-filled mb-2" style={{ fontSize: '10px' }}>{item.tag}</div>
                <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '19px', fontWeight: 700, color: 'var(--ink)' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)', marginTop: '4px' }}>
                  {item.detail}
                </div>
              </SketchCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
