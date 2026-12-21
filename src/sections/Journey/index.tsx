import { motion } from 'framer-motion'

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
    title: 'Full-Stack Web & Desktop Foundations',
    subtitle: 'Complaint Management System & Browser Tooling',
    desc: 'Built the 3-tier Java Online Complaint Management System (JSP, Servlets, MySQL, Tomcat 9, Maven) and explored client-side TypeScript projects.',
    tags: ['Java', 'Servlets', 'MySQL', 'Tomcat 9'],
  },
  {
    year: '2026',
    title: 'Systems Engineering & Scalable Web Platforms',
    subtitle: 'Control Center, Linux Manager & MockTest Portal',
    desc: 'Patched a Linux kernel hwmon driver with a 15s fan watchdog (C), built a Polkit-safe Qt 6 system manager (C++20), shipped the NPTEL Mock Exam Portal for 300 concurrent users (TypeScript), and built RetroBox (Angular / JSNES).',
    tags: ['C / Kernel', 'C++20 / Qt 6', 'TypeScript', 'PostgreSQL'],
  },
  {
    year: 'NOW',
    title: 'Deeper Systems & Internship Preparation',
    subtitle: 'Preparing for Software Engineering Internships',
    desc: 'Hardening Linux system tools and full-stack platforms while seeking software engineering internships and hands-on technical collaborations.',
    tags: ['Internship Ready', 'Systems', 'Full Stack', 'Collaborations'],
    current: true,
  },
]

export function JourneySection() {
  return (
    <section
      id="journey"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#080808',
        padding: 'var(--section-pad) 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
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
          <div className="section-label">LEARNING JOURNEY</div>
          <h2 className="section-heading">
            TIMELINE &amp; <span className="section-heading-red">PROGRESS</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {CHRONOLOGICAL_JOURNEY.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="studio-card grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              style={{
                padding: '28px',
                background: step.current ? '#110606' : '#0b0b0b',
                borderColor: step.current ? 'rgba(255, 0, 0, 0.55)' : 'rgba(255, 255, 255, 0.12)',
              }}
            >
              {/* Huge Year Marker */}
              <div className="md:col-span-3 flex items-center gap-3">
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(36px, 4.5vw, 56px)',
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: '-0.04em',
                    color: step.current ? 'var(--red)' : 'var(--ink)',
                  }}
                >
                  {step.year}
                </span>
                {step.current && (
                  <span className="anim-pulse-red" style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--red)' }} />
                )}
              </div>

              {/* Content */}
              <div className="md:col-span-9">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                  {step.title}
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--red)', letterSpacing: '0.06em', marginBottom: '12px' }}>
                  {step.subtitle}
                </div>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-mid)', lineHeight: 1.65, marginBottom: '16px', maxWidth: 720 }}>
                  {step.desc}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {step.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="sketch-tag" style={{ fontSize: '10px' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
