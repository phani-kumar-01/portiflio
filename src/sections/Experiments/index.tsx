import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'

interface SandboxItem {
  id: string
  title: string
  subtitle: string
  desc: string
  status: 'BUILDING' | 'CONCEPT' | 'EXPERIMENTAL' | 'ARCHIVED'
  icon: string
  tags: string[]
  details: string
}

const SANDBOX_ITEMS: SandboxItem[] = [
  {
    id: 'vaani-voice',
    title: 'VAANI Local Voice Pipeline',
    subtitle: '100% Offline Speech Intelligence',
    desc: 'faster-whisper INT8 transcription + GGUF quantized LLM + Piper neural voice synthesis running completely offline on CPU.',
    status: 'BUILDING',
    icon: '🎙️',
    tags: ['faster-whisper', 'Ollama', 'Piper TTS', 'Python'],
    details: 'Demonstrated sub-800ms voice query latency without single byte of audio leaving local device.',
  },
  {
    id: 'ai-exam',
    title: 'AI Exam Vision Evaluator',
    subtitle: 'Handwritten Answer-Paper Engine',
    desc: 'Computer vision deskewing, handwriting line extraction, and automated first-pass grading with LLM rubrics.',
    status: 'CONCEPT',
    icon: '📄',
    tags: ['OpenCV', 'TrOCR', 'FastAPI', 'LLM Rubric'],
    details: 'Supports double-pass teacher verification dashboard with confidence heatmaps.',
  },
  {
    id: 'linux-lab',
    title: 'Linux Multi-Distro Lab',
    subtitle: 'Kernel & Firmware Playground',
    desc: '9+ Linux distributions across metal and hypervisors. Flashing custom UEFI firmware, GRUB rescue & dual boots.',
    status: 'EXPERIMENTAL',
    icon: '🐧',
    tags: ['Arch Linux', 'Kali', 'UEFI Flashing', 'GRUB'],
    details: 'Mastery over systemd services, X11/Wayland configs, and low-level disk partitioning.',
  },
  {
    id: 'blender-assets',
    title: 'Blender 3D Environment Studio',
    subtitle: 'Stylized Assets & Shaders',
    desc: '3D developer room assets, procedural shader networks, HDRI lighting and Three.js glTF pipeline optimization.',
    status: 'EXPERIMENTAL',
    icon: '🧊',
    tags: ['Blender 3D', 'Principled BSDF', 'glTF', 'Lighting'],
    details: 'Engineered custom low-poly models with baked lighting maps for instant web rendering.',
  },
  {
    id: 'ue5-mechanics',
    title: 'Unreal Engine 5 Mechanics',
    subtitle: 'Physics & Cinematic Cameras',
    desc: 'Exploring character locomotion blueprints, Lumen global illumination, and dynamic narrative camera sequences.',
    status: 'EXPERIMENTAL',
    icon: '🎮',
    tags: ['UE5', 'Blueprints', 'Lumen', 'Nanite'],
    details: 'Prototyped third-person interaction triggers and level streaming logic.',
  },
  {
    id: 'cpp-algorithms',
    title: 'C++ Competitive Algorithm Lab',
    subtitle: 'High-Performance Problem Solving',
    desc: 'Solving competitive programming challenges on CodeChef utilizing binary search, two pointers, graphs, and dynamic programming.',
    status: 'BUILDING',
    icon: '⚡',
    tags: ['C++', 'CodeChef', 'DSA', 'Algorithms'],
    details: 'Optimizing algorithmic complexity to stay under tight execution time limits.',
  },
]

export function ExperimentsSection() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section
      id="experiments"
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
          style={{ marginBottom: '40px' }}
        >
          <div className="section-label">— lab & prototypes</div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading">The Sandbox</h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-mid)', maxWidth: '440px', margin: 0 }}>
              Where experiments and prototypes live. Not every experiment needs to become a company — the reward is mastery.
            </p>
          </div>
        </motion.div>

        {/* Sandbox Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '20px',
          }}
        >
          {SANDBOX_ITEMS.map((item, idx) => {
            const isExpanded = activeId === item.id

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SketchCard
                  rotate={idx % 2 === 0 ? -0.3 : 0.3}
                  padding="20px"
                  shadow="sm"
                  onClick={() => setActiveId(isExpanded ? null : item.id)}
                  style={{
                    background: isExpanded ? 'var(--yellow-bg)' : 'var(--white)',
                    borderColor: 'var(--ink)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span style={{ fontSize: '24px' }}>{item.icon}</span>
                    <span
                      style={{
                        fontSize: '9px',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: '2px',
                        border: '1px solid var(--ink)',
                        background: item.status === 'BUILDING' ? 'var(--yellow)' : 'var(--white)',
                        color: 'var(--ink)',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-sketch)',
                      fontSize: '20px',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      margin: '0 0 2px',
                    }}
                  >
                    {item.title}
                  </h3>

                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: 'var(--ink-light)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      marginBottom: '8px',
                    }}
                  >
                    {item.subtitle}
                  </div>

                  <p style={{ fontSize: '13px', color: 'var(--ink-mid)', lineHeight: 1.5, marginBottom: '12px' }}>
                    {item.desc}
                  </p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                          background: 'var(--paper)',
                          border: '1px solid var(--ink)',
                          padding: '10px 12px',
                          borderRadius: '2px',
                          marginBottom: '12px',
                          fontSize: '12.5px',
                          color: 'var(--ink)',
                          lineHeight: 1.5,
                          fontFamily: 'var(--font-sketch)',
                        }}
                      >
                        💡 Note: {item.details}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap gap-1">
                    {item.tags.map(t => (
                      <span
                        key={t}
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 600,
                          padding: '1px 6px',
                          borderRadius: '2px',
                          border: '1px solid var(--ink-light)',
                          background: 'var(--paper)',
                          color: 'var(--ink)',
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </SketchCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
