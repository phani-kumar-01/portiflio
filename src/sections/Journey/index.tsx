import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'

interface Milestone {
  title: string
  period: string
  desc: string
  tags: string[]
}

interface FocusArea {
  topic: string
  status: 'building' | 'exploring' | 'practicing'
  details: string
}

const MILESTONES: Milestone[] = [
  {
    title: 'Deloitte Australia Cyber Job Simulation',
    period: 'Jan 2026',
    desc: 'Practical enterprise cybersecurity analysis, threat mitigation, vulnerability assessment, and compliance reporting.',
    tags: ['Cybersecurity', 'Risk Analysis', 'Enterprise Compliance'],
  },
  {
    title: 'VAANI — Local Voice Intelligence',
    period: '2025–Present',
    desc: 'Architected and built an offline voice assistant integrating speech recognition, local LLM execution, and neural speech synthesis.',
    tags: ['Python', 'faster-whisper', 'Ollama', 'FastAPI'],
  },
]

const FOCUS_AREAS: FocusArea[] = [
  {
    topic: 'Local AI Systems',
    status: 'building',
    details: 'On-device LLM inference, offline speech processing, and CPU pipeline optimization.',
  },
  {
    topic: 'Full-Stack Applications',
    status: 'building',
    details: 'React, Spring Boot, FastAPI, and relational database systems.',
  },
  {
    topic: 'Systems & Linux',
    status: 'practicing',
    details: 'Linux environments, system tooling, shell scripts, and workflow optimization.',
  },
  {
    topic: 'Creative Development',
    status: 'exploring',
    details: 'Blender 3D environments, Unreal Engine 5, motion graphics, and video production.',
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
          <div className="section-label">— experience & focus</div>
          <h2 className="section-heading">Milestones & Growth</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Timeline Milestones (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3
              style={{
                fontFamily: 'var(--font-sketch)',
                fontSize: '22px',
                fontWeight: 700,
                color: 'var(--ink)',
                marginBottom: '4px',
              }}
            >
              Timeline Highlights
            </h3>

            {/* Vertical timeline cards */}
            <div style={{ position: 'relative', paddingLeft: '28px' }}>
              {/* Vertical dashed line */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  bottom: '12px',
                  left: '8px',
                  width: '2px',
                  borderLeft: '2px dashed var(--ink-light)',
                }}
              />

              <div className="flex flex-col gap-6">
                {MILESTONES.map((m, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    style={{ position: 'relative' }}
                  >
                    {/* Circle on timeline */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '-26px',
                        top: '16px',
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        background: 'var(--yellow)',
                        border: '2px solid var(--ink)',
                        boxShadow: '1px 1px 0px var(--ink)',
                        zIndex: 2,
                      }}
                    />

                    <SketchCard rotate={idx === 0 ? -0.4 : 0.3} padding="20px">
                      <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                        <div style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--ink)' }}>
                          {m.title}
                        </div>
                        <span
                          style={{
                            fontFamily: 'var(--font-sketch)',
                            fontSize: '13px',
                            fontWeight: 700,
                            padding: '2px 8px',
                            background: 'var(--yellow-bg)',
                            border: '1.5px solid var(--yellow-dark)',
                            borderRadius: '2px',
                            color: 'var(--ink)',
                          }}
                        >
                          {m.period}
                        </span>
                      </div>

                      <p style={{ fontSize: '14px', color: 'var(--ink-mid)', lineHeight: 1.65, marginBottom: '12px' }}>
                        {m.desc}
                      </p>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {m.tags.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            style={{
                              fontSize: '11px',
                              fontWeight: 600,
                              padding: '2px 7px',
                              borderRadius: '2px',
                              border: '1px solid var(--ink-light)',
                              background: 'var(--paper)',
                              color: 'var(--ink)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </SketchCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Focus Areas (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3
              style={{
                fontFamily: 'var(--font-sketch)',
                fontSize: '22px',
                fontWeight: 700,
                color: 'var(--ink)',
                marginBottom: '4px',
              }}
            >
              Current Focus
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {FOCUS_AREAS.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                >
                  <SketchCard rotate={idx % 2 === 0 ? 0.3 : -0.3} padding="16px">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--ink)' }}>
                        {item.topic}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '1px 6px',
                          borderRadius: '2px',
                          border: '1px solid var(--ink)',
                          background: item.status === 'building' ? 'var(--yellow)' : 'var(--paper-2)',
                          color: 'var(--ink)',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--ink-mid)', lineHeight: 1.5, margin: 0 }}>
                      {item.details}
                    </p>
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
