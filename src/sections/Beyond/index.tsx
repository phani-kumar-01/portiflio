import { motion } from 'framer-motion'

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

export function BeyondSection() {
  return (
    <section
      id="beyond"
      style={{
        paddingTop: '90px',
        paddingBottom: '40px',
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
          style={{ marginBottom: '44px' }}
        >
          <span className="section-eyebrow">CREATIVE TECHNOLOGY</span>
          <h2 className="section-title">Creative Work</h2>
          <p className="section-desc">
            Complementing software engineering with 3D design, motion graphics, video production, and UI prototyping.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {CREATIVE_DISCIPLINES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="editorial-card group flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '20px',
                transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.borderColor = 'rgba(110, 168, 255, 0.35)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'var(--border-color)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div>
                {/* Visual Image Banner */}
                <div
                  className="overflow-hidden rounded-lg mb-4 border border-[var(--border-color)]"
                  style={{ height: '160px', backgroundColor: '#07080B' }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                    className="group-hover:scale-[1.03]"
                  />
                </div>

                {/* Eyebrow Tool */}
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--accent)',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  {item.tools}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: '22px',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: '14.5px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginBottom: '18px',
                  }}
                >
                  {item.desc}
                </p>
              </div>

              {/* Tags Footer */}
              <div
                className="flex items-center gap-2 flex-wrap pt-3"
                style={{ borderTop: '1px solid var(--border-color)' }}
              >
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      padding: '2px 9px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
