import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'

interface JourneyStep {
  year: string
  title: string
  subtitle: string
  desc: string
  tags: string[]
  current?: boolean
}

const CHRONOLOGICAL_JOURNEY: JourneyStep[] = [
  {
    year: '2024',
    title: 'Started B.Tech Information Technology',
    subtitle: 'Sasi Institute of Technology & Engineering',
    desc: 'Began undergraduate engineering studies. Focused on computer science fundamentals, data structures, Java OOP, and relational database systems.',
    tags: ['B.Tech IT', 'Java', 'Data Structures', 'SQL'],
  },
  {
    year: '2025',
    title: 'Built Software Projects & AI Experiments',
    subtitle: 'Full-Stack Web & Desktop Apps',
    desc: 'Built production 3-tier Java web apps (College Complaint System, Expense Tracker) and started experiments with local speech processing & AI models.',
    tags: ['Java Servlets', 'MySQL', 'Desktop Apps', 'Python'],
  },
  {
    year: '2026',
    title: 'Full-Stack, Linux & Local AI Systems',
    subtitle: 'VAANI Speech Assistant & Systems Engineering',
    desc: 'Architected VAANI 100% offline voice assistant (whisper + Ollama + Piper), expanded Linux workflow automation, and completed Deloitte Cyber simulation.',
    tags: ['VAANI AI', 'faster-whisper', 'Linux', 'Cybersecurity'],
  },
  {
    year: 'NOW',
    title: 'Deeper Systems & Internship Preparation',
    subtitle: 'Preparing for Software Engineering Internships',
    desc: 'Building production-grade local AI and full-stack applications while seeking software engineering internships and technical collaborations.',
    tags: ['Internship Ready', 'AI Systems', 'Full Stack', 'Collaborations'],
    current: true,
  },
]

export function JourneySection() {
  return (
    <section
      id="journey"
      style={{
        background: 'var(--paper-2)',
        padding: 'clamp(80px, 12vh, 120px) 0',
        borderTop: '1.5px solid var(--ink)',
        borderBottom: '1.5px solid var(--ink)',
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
          style={{ marginBottom: '44px' }}
        >
          <div className="section-label">— LEARNING JOURNEY</div>
          <h2 className="section-heading">Timeline & Progress</h2>
        </motion.div>

        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ position: 'relative', paddingLeft: '32px' }}>
            {/* Vertical dashed timeline line */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                bottom: '16px',
                left: '10px',
                width: '2px',
                borderLeft: '2px dashed var(--ink-light)',
              }}
            />

            <div className="flex flex-col gap-8">
              {CHRONOLOGICAL_JOURNEY.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  style={{ position: 'relative' }}
                >
                  {/* Circle marker on timeline */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-31px',
                      top: '20px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: step.current ? '#10b981' : 'var(--yellow)',
                      border: '2px solid var(--ink)',
                      boxShadow: '1px 1px 0px var(--ink)',
                      zIndex: 2,
                    }}
                  />

                  <SketchCard rotate={idx % 2 === 0 ? -0.4 : 0.4} padding="24px" shadow={step.current ? 'md' : 'sm'}>
                    <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                      <div>
                        <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink)' }}>
                          {step.title}
                        </div>
                        <div style={{ fontSize: '13px', color: 'var(--ink-light)', fontWeight: 600 }}>
                          {step.subtitle}
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-sketch)',
                          fontSize: '15px',
                          fontWeight: 700,
                          padding: '3px 10px',
                          background: step.current ? 'var(--yellow)' : 'var(--yellow-bg)',
                          border: '1.5px solid var(--ink)',
                          borderRadius: '3px',
                          color: 'var(--ink)',
                          boxShadow: '1.5px 1.5px 0px var(--ink)',
                        }}
                      >
                        {step.year}
                      </span>
                    </div>

                    <p style={{ fontSize: '14.5px', color: 'var(--ink-mid)', lineHeight: 1.65, marginBottom: '14px' }}>
                      {step.desc}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap">
                      {step.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 600,
                            padding: '2px 8px',
                            borderRadius: '2px',
                            border: '1px solid var(--ink-light)',
                            background: 'var(--paper)',
                            color: 'var(--ink)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SketchCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
