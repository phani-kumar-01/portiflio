import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'
import { getAssetUrl } from '@/utils/asset'

interface CreativeCard {
  title: string
  tools: string
  desc: string
  tags: string[]
  image: string
}

const CREATIVE_DISCIPLINES: CreativeCard[] = [
  {
    title: '3D Art & Environments',
    tools: 'Blender 3D',
    desc: '3D asset modeling, hard-surface objects, procedural shading, and atmospheric environment lighting.',
    tags: ['modeling', 'shading', 'lighting'],
    image: '/assets/projects/grav_airgapped_ai_1787407185890.png',
  },
  {
    title: 'Motion Graphics',
    tools: 'After Effects',
    desc: 'Typography motion, dynamic title sequences, visual effects compositing, and anime AMV editing.',
    tags: ['motion graphics', 'AMV editing', 'compositing'],
    image: '/assets/projects/grav_semantic_extraction_1787407197702.png',
  },
  {
    title: 'Video Production & Editing',
    tools: 'Premiere Pro',
    desc: 'Velocity video editing, color grading, audio sync, and H.265/HEVC export optimization.',
    tags: ['velocity editing', 'color grading', 'H.265 delivery'],
    image: '/assets/projects/grav_engineering_loop_1787407170642.png',
  },
  {
    title: 'UI/UX Design Systems',
    tools: 'Figma',
    desc: 'Component-driven layout design, wireframing, high-fidelity prototypes, and dark UI design systems.',
    tags: ['UI systems', 'prototyping', 'wireframes'],
    image: '/assets/projects/media__1787407450299.png',
  },
]

const ROTATIONS = [-0.4, 0.4, -0.3, 0.3]

export function BeyondSection() {
  return (
    <section
      id="beyond"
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
          style={{ marginBottom: '44px' }}
        >
          <div className="section-label">— creative media</div>
          <h2 className="section-heading">Beyond Code</h2>
          <p style={{ fontSize: '15px', color: 'var(--ink-mid)', maxWidth: '500px', marginTop: '6px' }}>
            Complementing software engineering with 3D design, motion graphics, video production, and UI prototyping.
          </p>
        </motion.div>

        {/* 2x2 Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 460px), 1fr))',
            gap: '28px',
          }}
        >
          {CREATIVE_DISCIPLINES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SketchCard
                rotate={ROTATIONS[idx % ROTATIONS.length]}
                padding="0px"
                shadow="sm"
                className="overflow-hidden h-full flex flex-col justify-between"
              >
                <div>
                  {/* Image container with ink border */}
                  <div
                    style={{
                      height: '180px',
                      overflow: 'hidden',
                      borderBottom: '1.5px solid var(--ink)',
                      background: 'var(--paper-2)',
                    }}
                  >
                    <img
                      src={getAssetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'contrast(1.05)',
                        transition: 'transform 0.3s ease',
                      }}
                      className="hover:scale-105"
                    />
                  </div>

                  {/* Content area */}
                  <div style={{ padding: '20px' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        background: 'var(--yellow)',
                        border: '1px solid var(--ink)',
                        borderRadius: '2px',
                        marginBottom: '8px',
                        fontFamily: 'var(--font-sketch)',
                      }}
                    >
                      {item.tools}
                    </span>

                    <h3
                      style={{
                        fontFamily: 'var(--font-sketch)',
                        fontSize: '22px',
                        fontWeight: 700,
                        color: 'var(--ink)',
                        margin: '0 0 6px',
                      }}
                    >
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '14px', color: 'var(--ink-mid)', lineHeight: 1.6, margin: '0 0 14px' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px 20px',
                    borderTop: '1px dashed var(--ink-light)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                  }}
                >
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '11px',
                        color: 'var(--ink-mid)',
                        background: 'var(--paper-2)',
                        padding: '2px 7px',
                        borderRadius: '2px',
                        border: '1px solid var(--ink-light)',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </SketchCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
