import { motion } from 'framer-motion'
import { getAssetUrl } from '@/utils/asset'

interface CreativeTool {
  name: string
  code: string
  discipline: string
  desc: string
  tags: string[]
  image: string
}

const CREATIVE_CATEGORIES: {
  title: string
  summary: string
  cols: string
  tools: CreativeTool[]
}[] = [
  {
    title: 'VIDEO & MOTION',
    summary: 'Motion graphics, timeline editing, velocity cuts, and keyframe animation.',
    cols: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    tools: [
      {
        name: 'After Effects',
        code: 'Ae',
        discipline: 'Motion Graphics & VFX',
        desc: 'Kinetic typography, dynamic title sequences, compositing, and beat-synced AMV editing.',
        tags: ['motion graphics', 'compositing', 'AMV'],
        image: '/assets/projects/grav_semantic_extraction_1787407197702.png',
      },
      {
        name: 'Premiere Pro',
        code: 'Pr',
        discipline: 'Video Editing & Grading',
        desc: 'Multi-track timeline editing, pacing, color grading, audio mixing, and H.265 delivery.',
        tags: ['editing', 'color grading', 'audio sync'],
        image: '/assets/projects/beyond_video.jpg',
      },
      {
        name: 'CapCut',
        code: 'Cc',
        discipline: 'Short-Form & Velocity',
        desc: 'Fast-turnaround vertical edits, speed ramping, beat-locked cuts, and transitions.',
        tags: ['velocity', 'speed ramps', 'short-form'],
        image: '/assets/projects/grav_engineering_loop_1787407170642.png',
      },
      {
        name: 'Alight Motion',
        code: 'Am',
        discipline: 'Mobile Motion & Keyframes',
        desc: 'Custom bezier easing curves, vector shape animation, camera shakes, and layered edits.',
        tags: ['keyframes', 'easing', 'transitions'],
        image: '/assets/projects/grav_airgapped_ai_1787407185890.png',
      },
    ],
  },
  {
    title: '3D & VECTOR DESIGN',
    summary: 'Hard-surface 3D modeling, studio lighting, and scalable vector identity work.',
    cols: 'grid-cols-1 md:grid-cols-2',
    tools: [
      {
        name: 'Blender',
        code: 'Bl',
        discipline: '3D Modeling & Lighting',
        desc: 'Hard-surface asset modeling, procedural shader networks, and dramatic studio lighting.',
        tags: ['modeling', 'shading', 'lighting'],
        image: '/assets/projects/beyond_3d.jpg',
      },
      {
        name: 'Adobe Illustrator',
        code: 'Ai',
        discipline: 'Vector Design & Identity',
        desc: 'Geometric marks, custom icons, monograms, posters, and scalable vector design systems.',
        tags: ['vector art', 'logos', 'identity'],
        image: '/assets/projects/beyond_uiux.jpg',
      },
    ],
  },
]

export function BeyondSection() {
  return (
    <section
      id="beyond"
      className="dot-grid-dark"
      style={{
        backgroundColor: '#080808',
        padding: 'var(--section-pad) 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14"
        >
          <div className="section-label">CREATIVE MEDIA</div>
          <h2 className="section-heading">
            BEYOND <span className="section-heading-red">CODE</span>
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--ink-mid)', maxWidth: 540, marginTop: '12px', lineHeight: 1.6 }}>
            Creative tools organized by discipline alongside software engineering.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {CREATIVE_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.08 }}
            >
              {/* Category Header */}
              <div
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6"
                style={{ borderBottom: '1px solid rgba(255, 0, 0, 0.35)' }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(22px, 2.5vw, 28px)',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {category.title}
                </h3>
                <span style={{ fontSize: '13.5px', color: 'var(--ink-light)' }}>
                  {category.summary}
                </span>
              </div>

              {/* Category Grid */}
              <div className={`grid ${category.cols} gap-6`}>
                {category.tools.map((item) => (
                  <article
                    key={item.name}
                    className="studio-card overflow-hidden flex flex-col justify-between"
                    style={{ background: '#0b0b0b' }}
                  >
                    <div>
                      <div
                        style={{
                          height: category.tools.length === 2 ? '210px' : '155px',
                          overflow: 'hidden',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                          background: '#000',
                          position: 'relative',
                        }}
                      >
                        <img
                          src={getAssetUrl(item.image)}
                          alt={item.name}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: 'contrast(1.08) brightness(0.84)',
                            transition: 'transform 0.35s ease',
                          }}
                          className="hover:scale-105"
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            width: 36,
                            height: 36,
                            borderRadius: '6px',
                            background: '#050505',
                            border: '1px solid #ff0000',
                            color: '#ff0000',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: 'var(--font-display)',
                            fontSize: '14px',
                            fontWeight: 700,
                          }}
                        >
                          {item.code}
                        </span>
                      </div>

                      <div style={{ padding: '20px' }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: 'var(--red)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            marginBottom: '6px',
                          }}
                        >
                          {item.discipline}
                        </div>
                        <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                          {item.name}
                        </h4>
                        <p style={{ fontSize: '13.5px', color: 'var(--ink-mid)', lineHeight: 1.55 }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex flex-wrap gap-1.5"
                      style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      {item.tags.map((tag) => (
                        <span key={tag} className="sketch-tag" style={{ fontSize: '10px' }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
