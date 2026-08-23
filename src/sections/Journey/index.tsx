import { motion } from 'framer-motion'

interface Milestone {
  title: string
  period: string
  desc: string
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
  },
  {
    title: 'VAANI — Local Voice Intelligence',
    period: '2025–Present',
    desc: 'Architected and built an offline voice assistant integrating speech recognition, local LLM execution, and neural speech synthesis.',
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
    <section id="journey" style={{ padding: '120px 0' }}>
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-eyebrow">EXPERIENCE & FOCUS</span>
          <h2 className="section-title">Milestones & Current Focus</h2>
          <p className="section-desc">
            Honest record of completed technical simulations, primary projects, and active areas of exploration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 1. Experience / Milestones List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="editorial-card p-6 md:p-8 h-full">
              <h3
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '24px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                Milestones & Experience
              </h3>

              <div className="flex flex-col gap-8">
                {MILESTONES.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--accent)',
                          backgroundColor: 'var(--accent-muted)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.period}
                      </span>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 2. Current Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="editorial-card p-6 md:p-8 h-full">
              <h3
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '24px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                Current Technical Focus
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOCUS_AREAS.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      padding: '16px',
                      borderRadius: '10px',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {item.topic}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          color: item.status === 'building' ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
