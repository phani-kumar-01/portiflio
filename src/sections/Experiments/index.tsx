import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SandboxItem {
  id: string
  num: string
  title: string
  subtitle: string
  desc: string
  status: 'BUILDING' | 'CONCEPT' | 'EXPERIMENTAL' | 'ARCHIVED'
  tags: string[]
  details: string
}

const SANDBOX_ITEMS: SandboxItem[] = [
  {
    id: 'vaani-voice',
    num: '01',
    title: 'VAANI Local Voice Pipeline',
    subtitle: '100% Offline Speech Intelligence',
    desc: 'faster-whisper INT8 transcription + GGUF quantized LLM + Piper neural voice synthesis running completely offline on CPU.',
    status: 'BUILDING',
    tags: ['faster-whisper', 'Ollama', 'Piper TTS', 'Python'],
    details: 'Demonstrated sub-800ms voice query latency without single byte of audio leaving local device.',
  },
  {
    id: 'ai-exam',
    num: '02',
    title: 'AI Exam Vision Evaluator',
    subtitle: 'Handwritten Answer-Paper Engine',
    desc: 'Computer vision deskewing, handwriting line extraction, and automated first-pass grading with LLM rubrics.',
    status: 'CONCEPT',
    tags: ['OpenCV', 'TrOCR', 'FastAPI', 'LLM Rubric'],
    details: 'Supports double-pass teacher verification dashboard with confidence heatmaps.',
  },
  {
    id: 'linux-lab',
    num: '03',
    title: 'Linux Multi-Distro Lab',
    subtitle: 'Kernel & Firmware Playground',
    desc: '9+ Linux distributions across metal and hypervisors. Flashing custom UEFI firmware, GRUB rescue & dual boots.',
    status: 'EXPERIMENTAL',
    tags: ['Arch Linux', 'Kali', 'UEFI Flashing', 'GRUB'],
    details: 'Mastery over systemd services, X11/Wayland configs, and low-level disk partitioning.',
  },
  {
    id: 'blender-assets',
    num: '04',
    title: 'Blender 3D Environment Studio',
    subtitle: 'Stylized Assets & Shaders',
    desc: '3D developer room assets, procedural shader networks, HDRI lighting and Three.js glTF pipeline optimization.',
    status: 'EXPERIMENTAL',
    tags: ['Blender 3D', 'Principled BSDF', 'glTF', 'Lighting'],
    details: 'Engineered custom low-poly models with baked lighting maps for instant web rendering.',
  },
  {
    id: 'ue5-mechanics',
    num: '05',
    title: 'Unreal Engine 5 Mechanics',
    subtitle: 'Physics & Cinematic Cameras',
    desc: 'Exploring character locomotion blueprints, Lumen global illumination, and dynamic narrative camera sequences.',
    status: 'EXPERIMENTAL',
    tags: ['UE5', 'Blueprints', 'Lumen', 'Nanite'],
    details: 'Prototyped third-person interaction triggers and level streaming logic.',
  },
  {
    id: 'cpp-algorithms',
    num: '06',
    title: 'C++ Competitive Algorithm Lab',
    subtitle: 'High-Performance Problem Solving',
    desc: 'Solving competitive programming challenges on CodeChef utilizing binary search, two pointers, graphs, and dynamic programming.',
    status: 'BUILDING',
    tags: ['C++', 'CodeChef', 'DSA', 'Algorithms'],
    details: 'Optimizing algorithmic complexity to stay under tight execution time limits.',
  },
]

export function ExperimentsSection() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section
      id="experiments"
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
          style={{ marginBottom: '44px' }}
        >
          <div className="section-label">05 // LAB &amp; PROTOTYPES</div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading">
              THE <span className="section-heading-red">SANDBOX</span>
            </h2>
            <p style={{ fontSize: '14.5px', color: 'var(--ink-mid)', maxWidth: 440, lineHeight: 1.6 }}>
              Where experiments and prototypes live. Not every experiment needs to become a company — the reward is mastery.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
          }}
        >
          {SANDBOX_ITEMS.map((item, idx) => {
            const isExpanded = activeId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setActiveId(isExpanded ? null : item.id)}
                className="studio-card"
                style={{
                  padding: '22px',
                  cursor: 'pointer',
                  background: isExpanded ? '#120606' : '#0a0a0a',
                  borderColor: isExpanded ? 'var(--red)' : 'rgba(255, 255, 255, 0.12)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--red)', letterSpacing: '0.12em' }}>
                    {item.num}
                  </span>
                  <span
                    className={item.status === 'BUILDING' ? 'sketch-tag sketch-tag-filled' : 'sketch-tag sketch-tag-yellow'}
                    style={{ fontSize: '9px' }}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                  {item.title}
                </h3>

                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--red)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                  {item.subtitle}
                </div>

                <p style={{ fontSize: '13.5px', color: 'var(--ink-mid)', lineHeight: 1.55, marginBottom: '14px' }}>
                  {item.desc}
                </p>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        overflow: 'hidden',
                        borderLeft: '2px solid var(--red)',
                        paddingLeft: '12px',
                        marginBottom: '14px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: '#f5f5f5',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.details}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap gap-1.5 items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map(t => (
                      <span key={t} className="sketch-tag" style={{ fontSize: '9.5px' }}>
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-light)' }}>
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
