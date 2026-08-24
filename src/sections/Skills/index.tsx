import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'

interface SkillItem {
  name: string
  note: string
  status: 'USED' | 'BUILDING' | 'LEARNING' | 'EXPLORING'
  iconText: string
}

const STATUS_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  USED: { bg: 'var(--yellow-bg)', text: 'var(--ink)', border: 'var(--yellow-dark)' },
  BUILDING: { bg: '#eef2ff', text: '#2563eb', border: '#93c5fd' },
  LEARNING: { bg: '#f3e8ff', text: '#7e22ce', border: '#d8b4fe' },
  EXPLORING: { bg: '#fff1f2', text: '#e11d48', border: '#fecdd3' },
}

const SKILL_BANDS: { num: string; category: string; color: string; items: SkillItem[] }[] = [
  {
    num: '01',
    category: 'PROGRAMMING',
    color: '#3B82F6',
    items: [
      { name: 'Python', note: 'AI pipelines, automation, FastAPI', status: 'USED', iconText: '🐍' },
      { name: 'Java', note: 'Enterprise web apps, OOP, Spring Boot', status: 'USED', iconText: '☕' },
      { name: 'C++', note: 'Competitive programming & DSA', status: 'USED', iconText: '⚡' },
      { name: 'JavaScript / TS', note: 'React, async workflows, frontend', status: 'USED', iconText: '🌐' },
      { name: 'SQL', note: 'Relational schemas, queries & indexes', status: 'USED', iconText: '🗃️' },
      { name: 'C', note: 'Low-level memory & systems foundations', status: 'LEARNING', iconText: '🔧' },
    ],
  },
  {
    num: '02',
    category: 'WEB & BACKEND',
    color: '#FF4FA3',
    items: [
      { name: 'React 19', note: 'Component UI, state management, Vite', status: 'USED', iconText: '⚛️' },
      { name: 'Spring Boot', note: 'Java RESTful backend APIs & auth', status: 'BUILDING', iconText: '🍃' },
      { name: 'FastAPI', note: 'Python asynchronous AI endpoints', status: 'USED', iconText: '🚀' },
      { name: 'JSP & Servlets', note: '3-tier MVC architecture & Tomcat', status: 'USED', iconText: '☕' },
      { name: 'Django', note: 'Full-stack Python web & ORM', status: 'EXPLORING', iconText: '🎯' },
      { name: 'HTML5 & CSS3', note: 'Responsive design & typography', status: 'USED', iconText: '🎨' },
    ],
  },
  {
    num: '03',
    category: 'AI & SPEECH',
    color: '#7C4DFF',
    items: [
      { name: 'faster-whisper', note: 'CTranslate2 INT8 speech-to-text', status: 'USED', iconText: '🎙️' },
      { name: 'Ollama (GGUF)', note: 'Local quantized model runtime', status: 'USED', iconText: '🦙' },
      { name: 'Piper TTS', note: 'Fast local neural text-to-speech', status: 'USED', iconText: '🔊' },
      { name: 'ONNX Runtime', note: 'Accelerated cross-platform inference', status: 'LEARNING', iconText: '⚡' },
      { name: 'OpenCV', note: 'Image deskewing & document vision', status: 'BUILDING', iconText: '👁️' },
    ],
  },
  {
    num: '04',
    category: 'SYSTEMS & DEVOPS',
    color: '#FF7A59',
    items: [
      { name: 'Linux (9+ Distros)', note: 'Arch, Ubuntu, Kali, systemd, GRUB', status: 'USED', iconText: '🐧' },
      { name: 'Git & GitHub', note: 'Branching, PRs, semantic commits', status: 'USED', iconText: '🐙' },
      { name: 'Docker', note: 'Containerization & reproducible environments', status: 'LEARNING', iconText: '🐳' },
      { name: 'MySQL & SQLite', note: 'Data normalization & queries', status: 'USED', iconText: '💾' },
      { name: 'VS Code / IntelliJ', note: 'Development tooling & debugging', status: 'USED', iconText: '💻' },
    ],
  },
  {
    num: '05',
    category: 'CREATIVE & 3D',
    color: '#10B981',
    items: [
      { name: 'Blender 3D', note: '3D polygon modeling, shading, lighting', status: 'USED', iconText: '🧊' },
      { name: 'After Effects', note: 'AMV motion graphics & compositing', status: 'USED', iconText: '🎬' },
      { name: 'Premiere Pro', note: 'Velocity editing & video delivery', status: 'USED', iconText: '🎞️' },
      { name: 'Figma', note: 'UI/UX wireframing & prototypes', status: 'USED', iconText: '📐' },
      { name: 'Unreal Engine 5', note: 'Blueprints, Lumen GI & physics', status: 'EXPLORING', iconText: '🎮' },
    ],
  },
]

export function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        background: 'var(--paper)',
        padding: 'clamp(80px, 12vh, 120px) 0',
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
          style={{ marginBottom: '40px' }}
        >
          <div className="section-label">— technical toolkit</div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading">Skills & Tools</h2>
            <div className="flex items-center gap-2 flex-wrap">
              {(['USED', 'BUILDING', 'LEARNING', 'EXPLORING'] as const).map(tag => {
                const s = STATUS_STYLE[tag]
                return (
                  <span
                    key={tag}
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '2px',
                      border: `1px solid ${s.border}`,
                      background: s.bg,
                      color: s.text,
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {tag}
                  </span>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* 5 Group Panels */}
        <div className="flex flex-col gap-6">
          {SKILL_BANDS.map((band, bandIdx) => (
            <motion.div
              key={band.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: bandIdx * 0.06 }}
            >
              <SketchCard
                padding="20px 24px"
                paper={true}
                rotate={bandIdx % 2 === 0 ? -0.2 : 0.2}
                style={{
                  borderLeft: `4px solid ${band.color}`,
                }}
              >
                {/* Group Title Row */}
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '13px', color: 'var(--ink-light)' }}>
                      {band.num}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-sketch)',
                        fontSize: '20px',
                        fontWeight: 700,
                        color: 'var(--ink)',
                        margin: 0,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {band.category}
                    </h3>
                  </div>
                  <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-light)' }}>
                    {band.items.length} tools
                  </span>
                </div>

                {/* Skill Chips Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 170px), 1fr))',
                    gap: '10px',
                  }}
                >
                  {band.items.map(item => {
                    const st = STATUS_STYLE[item.status]
                    return (
                      <div
                        key={item.name}
                        style={{
                          background: 'var(--white)',
                          border: '1.5px solid var(--ink)',
                          boxShadow: '2px 2px 0px var(--ink)',
                          borderRadius: '2px',
                          padding: '10px 12px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          minHeight: '82px',
                          transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
                          cursor: 'default',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.transform = 'translate(-2px, -2px)'
                          e.currentTarget.style.boxShadow = '4px 4px 0px var(--ink)'
                          e.currentTarget.style.background = 'var(--yellow-bg)'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.transform = 'translate(0, 0)'
                          e.currentTarget.style.boxShadow = '2px 2px 0px var(--ink)'
                          e.currentTarget.style.background = 'var(--white)'
                        }}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <span style={{ fontSize: '16px' }}>{item.iconText}</span>
                          <span
                            style={{
                              fontSize: '9px',
                              fontWeight: 700,
                              padding: '1px 5px',
                              borderRadius: '2px',
                              border: `1px solid ${st.border}`,
                              background: st.bg,
                              color: st.text,
                            }}
                          >
                            {item.status}
                          </span>
                        </div>

                        <div>
                          <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.2 }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--ink-mid)', marginTop: '2px', lineHeight: 1.3 }}>
                            {item.note}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </SketchCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
