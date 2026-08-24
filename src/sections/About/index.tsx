import { motion } from 'framer-motion'
import { SketchCard } from '@/components/ui/SketchCard'
import { TapeStrip, Star4Point } from '@/components/ui/Doodles'
import { getAssetUrl } from '@/utils/asset'

const WHAT_I_CARE_ABOUT = [
  'Building real projects instead of just studying theory',
  'Understanding systems under the hood (OS, memory, I/O)',
  'Making software practical and offline-first',
  'Learning deeply through hands-on debugging',
  'Keeping creative work (3D/media) alongside engineering',
]

export function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: 'var(--paper-2)',
        padding: 'clamp(80px, 12vh, 120px) 0',
        borderTop: '1.5px solid var(--ink)',
        borderBottom: '1.5px solid var(--ink)',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', top: '20px', right: '10%', opacity: 0.3 }} className="anim-float">
        <Star4Point size={24} color="var(--ink)" />
      </div>

      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-label">— ABOUT ME</div>
          <h2 className="section-heading">About Phani</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Main Statement Card (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-8 flex flex-col gap-6"
          >
            <SketchCard
              padding="clamp(28px, 4vw, 44px)"
              rotate={-0.3}
              shadow="md"
            >
              <div style={{ position: 'absolute', top: -11, left: 30, zIndex: 5 }}>
                <TapeStrip width={90} height={20} angle={-3} color="rgba(254, 240, 138, 0.9)" />
              </div>

              <p
                style={{
                  fontSize: 'clamp(20px, 2.3vw, 25px)',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  lineHeight: 1.5,
                  marginBottom: '20px',
                  fontFamily: 'var(--font-sketch)',
                }}
              >
                I am a B.Tech Information Technology student focused on building functional software, on-device AI tools, and creative digital experiences.
              </p>

              <p
                style={{
                  fontSize: '15.5px',
                  color: 'var(--ink-mid)',
                  lineHeight: 1.75,
                  marginBottom: '16px',
                  fontFamily: 'var(--font-body)',
                }}
              >
                I enjoy learning by building real projects, debugging complex edge cases under pressure, and understanding how systems operate beneath abstractions.
              </p>

              <p
                style={{
                  fontSize: '15.5px',
                  color: 'var(--ink-mid)',
                  lineHeight: 1.75,
                  fontFamily: 'var(--font-body)',
                }}
              >
                My technical work centers around local AI inference (speech recognition & on-device LLMs), full-stack web applications (Java & Python), Linux environments, and 3D visual production.
              </p>
            </SketchCard>

            {/* "What I Care About" Card */}
            <SketchCard padding="28px" shadow="sm" rotate={0.4}>
              <div
                style={{
                  fontFamily: 'var(--font-sketch)',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: 'var(--ink-light)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '14px',
                }}
              >
                ✦ WHAT I CARE ABOUT
              </div>
              <ul className="flex flex-col gap-2.5 m-0 p-0" style={{ listStyle: 'none' }}>
                {WHAT_I_CARE_ABOUT.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span style={{ color: 'var(--yellow-dark)', fontWeight: 'bold' }}>✓</span>
                    <span style={{ fontSize: '15px', color: 'var(--ink)', fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </SketchCard>
          </motion.div>

          {/* Education & Context Sidebar (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            {/* Developer Polaroid Photo Card */}
            <SketchCard rotate={1.2} padding="12px" shadow="md">
              <div style={{ position: 'absolute', top: -10, right: 20, zIndex: 5 }}>
                <TapeStrip width={70} height={18} angle={4} color="rgba(254, 240, 138, 0.9)" />
              </div>
              <div
                style={{
                  borderRadius: '4px',
                  overflow: 'hidden',
                  border: '1.5px solid var(--ink)',
                  background: 'var(--white)',
                  marginBottom: '10px',
                }}
              >
                <img
                  src={getAssetUrl('/assets/profile/phani_avatar.png')}
                  alt="Phani Kumar - Developer Portrait"
                  style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                />
              </div>
              <div style={{ textAlign: 'center', fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-mid)' }}>
                ✦ Phani @ Workspace
              </div>
            </SketchCard>

            <SketchCard rotate={-0.4} padding="24px" shadow="sm">
              <div
                style={{
                  fontFamily: 'var(--font-sketch)',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: 'var(--ink-light)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '12px',
                }}
              >
                ACADEMIC PROFILE
              </div>

              <div style={{ marginBottom: '18px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                  HEMANTH NAGA VENKATA PHANIKUMAR
                </div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink)', marginBottom: '2px' }}>
                  B.Tech Information Technology
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--yellow-dark)', marginBottom: '4px' }}>
                  Sasi Institute of Technology & Engineering
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-mid)' }}>
                  Batch 2024–2028 · India
                </div>
              </div>

              <div style={{ borderTop: '1.5px dashed var(--ink-light)', paddingTop: '16px' }} className="flex flex-col gap-3">
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
                    DEVELOPMENT ENVIRONMENT
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)' }}>
                    Linux / Arch & Ubuntu
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
                    PRIMARY INTERESTS
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)' }}>
                    Local AI Speech · Enterprise Java · Linux Systems
                  </div>
                </div>
              </div>
            </SketchCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
