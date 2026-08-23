import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkle, Star4Point } from '@/components/ui/Doodles'

interface SandboxItem {
  id: string
  title: string
  subtitle: string
  desc: string
  status: 'BUILDING' | 'CONCEPT' | 'EXPERIMENTAL' | 'ARCHIVED'
  color: string
  accent: string
  icon: string
  tags: string[]
  details: string
}

const STATUS_BADGE_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  BUILDING: { bg: 'rgba(255, 79, 163, 0.15)', text: '#FF4FA3', border: 'rgba(255, 79, 163, 0.4)' },
  EXPERIMENTAL: { bg: 'rgba(124, 77, 255, 0.15)', text: '#9B8CFF', border: 'rgba(124, 77, 255, 0.4)' },
  CONCEPT: { bg: 'rgba(255, 122, 89, 0.15)', text: '#FF7A59', border: 'rgba(255, 122, 89, 0.4)' },
  ARCHIVED: { bg: 'rgba(185, 200, 232, 0.12)', text: '#B9C8E8', border: 'rgba(185, 200, 232, 0.3)' },
}

const SANDBOX_ITEMS: SandboxItem[] = [
  {
    id: 'vaani-voice',
    title: 'VAANI Local Voice Pipeline',
    subtitle: '100% Offline Speech Intelligence',
    desc: 'faster-whisper INT8 transcription + GGUF quantized LLM + Piper neural voice synthesis running completely offline on CPU.',
    status: 'BUILDING',
    color: '#3B82F6',
    accent: '#FF4FA3',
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
    color: '#FF4FA3',
    accent: '#FF70B5',
    icon: '📄',
    tags: ['OpenCV', 'TrOCR', 'FastAPI', 'LLM Rubric'],
    details: 'Supports double-pass teacher verification dashboard with confidence heatmaps.',
  },
  {
    id: 'linux-lab',
    title: 'Linux Multi-Distro Lab',
    subtitle: 'Kernel & Firmware Playground',
    desc: '9+ Linux distributions across metal and hypervisors. Flashing custom MrChromebox UEFI firmware, GRUB rescue & dual boots.',
    status: 'EXPERIMENTAL',
    color: '#FF7A59',
    accent: '#FFBFA5',
    icon: '🐧',
    tags: ['Arch Linux', 'Kali', 'UEFI Flashing', 'GRUB'],
    details: 'Mastery over systemd services, X11/Wayland configs, and low-level disk partitioning.',
  },
  {
    id: 'blender-assets',
    title: 'Blender 3D Environment Studio',
    subtitle: 'Anime Aesthetic Assets & Shaders',
    desc: 'Stylized anime developer room assets, procedural shader networks, HDRI lighting and Three.js glTF pipeline optimization.',
    status: 'EXPERIMENTAL',
    color: '#7C4DFF',
    accent: '#9B8CFF',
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
    color: '#74D69A',
    accent: '#3B82F6',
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
    color: '#3B82F6',
    accent: '#7C4DFF',
    icon: '⚡',
    tags: ['C++', 'CodeChef', 'DSA', 'Algorithms'],
    details: 'Optimizing algorithmic complexity to stay under tight execution time limits.',
  },
]

export function ExperimentsSection() {
  const [activeItem, setActiveItem] = useState<SandboxItem | null>(null)

  return (
    <section
      id="experiments"
      style={{
        background: 'linear-gradient(180deg, #06143B 0%, #081B4B 50%, #06143B 100%)',
        padding: 'clamp(80px, 12vh, 140px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: '10%', right: '5%', opacity: 0.15 }}>
        <Sparkle size={70} color="#74D69A" />
      </div>

      <div className="editorial-container relative z-10">
        {/* Section Header */}
        <div style={{ marginBottom: 'clamp(36px, 6vh, 64px)' }}>
          <div className="flex items-center gap-3 mb-2">
            <span className="section-badge" style={{ color: 'var(--success)' }}>
              LAB
            </span>
            <span className="w-8 h-px bg-pink-500/30" />
            <span className="font-handwritten text-pink-300 text-lg">
              experiments & prototypes 🧪
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              style={{
                fontSize: 'clamp(44px, 8vw, 96px)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.92,
                margin: 0,
              }}
            >
              THE
              <br />
              <span className="gradient-warm-text">SANDBOX</span>
            </h2>

            <p
              style={{
                color: 'var(--text-secondary-dark)',
                fontSize: 'clamp(14px, 1.2vw, 16px)',
                lineHeight: 1.6,
                maxWidth: '460px',
                margin: 0,
              }}
            >
              Where experiments, prototypes and unfinished ideas live. Not every experiment needs to become a company — the reward is mastery.
            </p>
          </div>
        </div>

        {/* Sandbox Grid with Interactive Hover & Expand */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '24px',
          }}
        >
          {SANDBOX_ITEMS.map(item => {
            const statusStyle = STATUS_BADGE_STYLE[item.status]
            const isSelected = activeItem?.id === item.id

            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => setActiveItem(isSelected ? null : item)}
                className="glass-dark"
                style={{
                  padding: '28px',
                  border: `1px solid ${isSelected ? item.color : 'rgba(124, 77, 255, 0.2)'}`,
                  boxShadow: isSelected
                    ? `0 20px 48px rgba(6, 20, 59, 0.8), 0 0 24px ${item.color}35`
                    : '0 8px 32px rgba(0, 0, 0, 0.3)',
                  transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                }}
              >
                {/* Top Row: Icon + Status */}
                <div className="flex items-center justify-between mb-4">
                  <span style={{ fontSize: '28px' }}>
                    {item.icon}
                  </span>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: '9999px',
                      fontSize: '9px',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      background: statusStyle.bg,
                      color: statusStyle.text,
                      border: `1px solid ${statusStyle.border}`,
                    }}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3
                  style={{
                    fontSize: 'clamp(17px, 1.8vw, 20px)',
                    fontWeight: 900,
                    color: '#FFFFFF',
                    margin: '0 0 4px',
                  }}
                >
                  {item.title}
                </h3>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: item.color,
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '12px',
                  }}
                >
                  {item.subtitle}
                </span>

                {/* Description */}
                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary-dark)',
                    margin: '0 0 16px',
                  }}
                >
                  {item.desc}
                </p>

                {/* Expanded Details when active */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        padding: '12px',
                        borderRadius: '8px',
                        background: 'rgba(6, 20, 59, 0.6)',
                        border: `1px solid ${item.color}30`,
                        marginBottom: '16px',
                        fontSize: '12px',
                        color: '#FFFFFF',
                        lineHeight: 1.5,
                      }}
                    >
                      💡 {item.details}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(t => (
                    <span
                      key={t}
                      style={{
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 700,
                        color: item.color,
                        background: `${item.color}15`,
                        border: `1px solid ${item.color}30`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
