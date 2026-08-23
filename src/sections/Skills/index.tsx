import { motion } from 'framer-motion'

interface SkillItem {
  name: string
  desc: string
  status?: string
}

interface SkillCategory {
  title: string
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'PROGRAMMING LANGUAGES',
    skills: [
      { name: 'Python', desc: 'AI pipelines, automation, backend development' },
      { name: 'Java', desc: 'OOP, web applications, backend services' },
      { name: 'C++', desc: 'Problem solving and algorithms' },
      { name: 'JavaScript / TypeScript', desc: 'Frontend web applications and async scripts' },
      { name: 'SQL', desc: 'Relational database queries and schemas' },
    ],
  },
  {
    title: 'WEB & BACKEND',
    skills: [
      { name: 'React', desc: 'Component-based user interfaces' },
      { name: 'Spring Boot', desc: 'Java REST APIs and backend architecture' },
      { name: 'FastAPI', desc: 'Python async endpoints and AI services' },
      { name: 'JSP / Servlets', desc: 'Java web application development' },
      { name: 'Django', desc: 'Full-stack web applications' },
    ],
  },
  {
    title: 'AI & SYSTEMS',
    skills: [
      { name: 'faster-whisper', desc: 'CPU-optimized speech recognition' },
      { name: 'Ollama', desc: 'Local LLM inference and model runtime' },
      { name: 'Piper TTS', desc: 'Fast local neural text-to-speech' },
      { name: 'Linux', desc: 'System configuration, distros and shell tooling' },
      { name: 'Git & GitHub', desc: 'Version control and team workflows' },
    ],
  },
  {
    title: 'CREATIVE TECH',
    skills: [
      { name: 'Blender 3D', desc: '3D modeling, procedural shading and lighting' },
      { name: 'After Effects', desc: 'Motion graphics, compositing and visual editing' },
      { name: 'Premiere Pro', desc: 'Video editing, color grading and audio sync' },
      { name: 'Figma', desc: 'UI design systems and interactive prototypes' },
    ],
  },
]

export function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        paddingTop: '100px',
        paddingBottom: '120px',
        scrollMarginTop: '100px',
      }}
    >
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <span className="section-eyebrow">SKILLS</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-desc">
            A practical summary of programming languages, web frameworks, AI systems, and creative tools.
          </p>
        </motion.div>

        {/* 2-Column Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className="editorial-card group"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '24px',
                transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(110, 168, 255, 0.35)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.25)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-color)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-4 pb-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent)',
                    display: 'inline-block',
                  }}
                />
                <h3
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: 'var(--accent)',
                    textTransform: 'uppercase',
                  }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skill Items Stacked Rows */}
              <div className="flex flex-col">
                {cat.skills.map((skill, sIdx) => {
                  const isLast = sIdx === cat.skills.length - 1
                  return (
                    <div
                      key={sIdx}
                      className="group/item cursor-default"
                      style={{
                        padding: '12px 10px',
                        borderRadius: '8px',
                        borderBottom: isLast ? 'none' : '1px solid rgba(255, 255, 255, 0.04)',
                        transition: 'transform 0.2s ease, background-color 0.2s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateX(4px)'
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateX(0)'
                        e.currentTarget.style.backgroundColor = 'transparent'
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <span
                          style={{
                            fontSize: '16px',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            transition: 'color 0.2s ease',
                          }}
                          className="group-hover/item:text-[var(--accent)]"
                        >
                          {skill.name}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '13.5px',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.5,
                        }}
                      >
                        {skill.desc}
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
