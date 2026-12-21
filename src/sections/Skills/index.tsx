import { motion } from 'framer-motion'

interface SkillItem {
  name: string
  note: string
  level: 'CORE' | 'WORKING' | 'EXPLORING'
}

const LEVEL_STYLE: Record<SkillItem['level'], { bg: string; text: string; border: string }> = {
  CORE:      { bg: '#ff0000', text: '#050505', border: '#ff0000' },
  WORKING:   { bg: 'rgba(255, 0, 0, 0.12)', text: '#ff4040', border: 'rgba(255, 0, 0, 0.4)' },
  EXPLORING: { bg: 'transparent', text: '#a8a8a8', border: 'rgba(255, 255, 255, 0.18)' },
}

const SKILL_GROUPS: { title: string; summary: string; items: SkillItem[] }[] = [
  {
    title: 'CORE LANGUAGES',
    summary: 'Primary languages used across kernel, desktop, and web projects.',
    items: [
      { name: 'C / C++20', note: 'Kernel modules, hwmon drivers, Qt 6 apps, memory & DSA', level: 'CORE' },
      { name: 'Java', note: '3-tier MVC web apps, Servlets, JSP, JDBC & Maven', level: 'CORE' },
      { name: 'TypeScript / JS', note: 'Full-stack monorepos, React, Angular & Fastify APIs', level: 'CORE' },
      { name: 'SQL', note: 'PostgreSQL 16, MySQL, SQLite, normalized schemas & indexing', level: 'CORE' },
    ],
  },
  {
    title: 'SYSTEMS & BACKEND',
    summary: 'Linux internals, native GUI toolkits, APIs, and deployment stacks.',
    items: [
      { name: 'Linux & Kernel', note: 'Arch & Ubuntu, ACPI/DSM, DKMS, systemd & Polkit safety', level: 'CORE' },
      { name: 'Qt 6 / QML & GTK4', note: 'Native desktop control centers, CMake & libadwaita', level: 'CORE' },
      { name: 'Node.js & Fastify', note: 'Stateless REST APIs, Drizzle ORM, session auth & workers', level: 'CORE' },
      { name: 'Docker & Nginx', note: 'Multi-replica Compose stacks, reverse proxy & Git workflows', level: 'WORKING' },
    ],
  },
  {
    title: 'FRONTEND & TESTING',
    summary: 'Architecture, client-side frameworks, and automated verification.',
    items: [
      { name: 'React & Angular', note: 'React 18/19, Angular 22, RxJS, Vite & Tailwind CSS', level: 'CORE' },
      { name: 'System Design', note: 'Data flow mapping, failure safety & concurrency boundaries', level: 'CORE' },
      { name: 'Testing & QA', note: 'Vitest, Playwright E2E, k6 load testing & audit logs', level: 'WORKING' },
      { name: 'Creative & 3D', note: 'After Effects, Premiere Pro, CapCut, Alight Motion, Blender & Illustrator', level: 'WORKING' },
    ],
  },
]

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#050505',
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
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="section-label">CAPABILITIES</div>
            <h2 className="section-heading">
              CORE <span className="section-heading-red">SKILLS</span>
            </h2>
          </div>

          <p style={{ fontSize: '14.5px', color: 'var(--ink-mid)', maxWidth: 440, lineHeight: 1.6 }}>
            A focused toolkit—no inflated buzzwords. I direct architecture, debug systems under the hood, and ship practical software end-to-end.
          </p>
        </motion.div>

        {/* Legend */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {(['CORE', 'WORKING', 'EXPLORING'] as const).map((level) => {
            const s = LEVEL_STYLE[level]
            return (
              <span
                key={level}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  padding: '3px 10px',
                  borderRadius: '2px',
                  border: `1px solid ${s.border}`,
                  background: s.bg,
                  color: s.text,
                }}
              >
                {level}
              </span>
            )
          })}
        </div>

        {/* 3 Focused Groups */}
        <div className="flex flex-col gap-6">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: groupIdx * 0.06 }}
              className="studio-card"
              style={{
                padding: 'clamp(22px, 3vw, 30px)',
                background: '#0a0a0a',
                borderLeft: '3px solid var(--red)',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <div className="flex items-baseline gap-3">
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(20px, 2.4vw, 26px)',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {group.title}
                  </h3>
                </div>
                <span style={{ fontSize: '13px', color: 'var(--ink-light)' }}>
                  {group.summary}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {group.items.map((item) => {
                  const st = LEVEL_STYLE[item.level]
                  return (
                    <div
                      key={item.name}
                      style={{
                        background: '#101010',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '4px',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '12px',
                        transition: 'border-color 0.18s ease, background 0.18s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#ff0000'
                        e.currentTarget.style.background = '#140707'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                        e.currentTarget.style.background = '#101010'
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.15 }}>
                          {item.name}
                        </div>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '8.5px',
                            fontWeight: 700,
                            padding: '2px 5px',
                            borderRadius: '2px',
                            border: `1px solid ${st.border}`,
                            background: st.bg,
                            color: st.text,
                            letterSpacing: '0.06em',
                            flexShrink: 0,
                          }}
                        >
                          {item.level}
                        </span>
                      </div>

                      <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)', lineHeight: 1.45 }}>
                        {item.note}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
