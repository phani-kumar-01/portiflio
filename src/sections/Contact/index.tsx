import { motion } from 'framer-motion'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'
import { SketchCard } from '@/components/ui/SketchCard'
import { SketchButton } from '@/components/ui/SketchButton'
import { Star4Point, WavyUnderline, ArrowCurved } from '@/components/ui/Doodles'

export function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        background: 'var(--paper-2)',
        padding: 'clamp(80px, 12vh, 120px) 0 40px',
        borderTop: '1.5px solid var(--ink)',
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
          style={{ textAlign: 'center', marginBottom: '32px' }}
        >
          <div className="section-label">— GET IN TOUCH</div>
          <h2 className="section-heading" style={{ fontSize: 'clamp(36px, 5.5vw, 64px)' }}>
            Let's Connect
          </h2>
        </motion.div>

        {/* Internship & Opportunities Availability Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{ maxWidth: 720, margin: '0 auto 36px', textAlign: 'center' }}
        >
          <div
            style={{
              padding: '16px 24px',
              background: 'var(--yellow-bg)',
              border: '1.5px solid var(--ink)',
              borderRadius: '4px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              ✦ AVAILABILITY STATUS ✦
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink)', fontFamily: 'var(--font-sketch)', marginBottom: '4px' }}>
              OPEN TO: Software Engineering Internships · AI / Full-Stack Collaborations
            </div>
            <div style={{ fontSize: '13px', color: 'var(--ink-mid)' }}>
              Currently a 3rd-year IT student at Sasi Institute of Technology & Engineering. Ready for summer 2026 roles & projects.
            </div>
          </div>
        </motion.div>

        {/* 1. Top 3 Info Cards (Email, Phone, Location) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          {/* Card 1: EMAIL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <SketchCard rotate={-0.4} padding="28px 20px" shadow="sm" className="text-center h-full flex flex-col items-center justify-center">
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  border: '1.5px solid var(--ink)',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--paper-2)',
                  fontSize: '20px',
                  marginBottom: '12px',
                }}
              >
                ✉️
              </div>
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                EMAIL
              </div>
              <a
                href={SOCIAL_LINKS.email}
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--ink-mid)',
                  textDecoration: 'none',
                  wordBreak: 'break-all',
                }}
              >
                {SOCIAL_LINKS.emailRaw}
              </a>
            </SketchCard>
          </motion.div>

          {/* Card 2: PHONE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            <SketchCard rotate={0.3} padding="28px 20px" shadow="sm" className="text-center h-full flex flex-col items-center justify-center">
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  border: '1.5px solid var(--ink)',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--paper-2)',
                  fontSize: '20px',
                  marginBottom: '12px',
                }}
              >
                📞
              </div>
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                PHONE
              </div>
              <a
                href={SOCIAL_LINKS.phone}
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--ink-mid)',
                  textDecoration: 'none',
                }}
              >
                {SOCIAL_LINKS.phoneRaw}
              </a>
            </SketchCard>
          </motion.div>

          {/* Card 3: LOCATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.26 }}
          >
            <SketchCard rotate={-0.3} padding="28px 20px" shadow="sm" className="text-center h-full flex flex-col items-center justify-center">
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  border: '1.5px solid var(--ink)',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--paper-2)',
                  fontSize: '20px',
                  marginBottom: '12px',
                }}
              >
                📍
              </div>
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '20px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                LOCATION
              </div>
              <span style={{ fontSize: '14px', color: 'var(--ink-mid)' }}>
                {PROFILE_INFO.location}
              </span>
            </SketchCard>
          </motion.div>
        </div>

        {/* 2. Large CONNECT WITH ME Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          style={{ position: 'relative', marginBottom: '48px' }}
        >
          <div style={{ position: 'absolute', left: '-32px', top: '40%', opacity: 0.4, display: 'none' }} className="lg:block">
            <ArrowCurved size={40} color="var(--ink)" />
          </div>

          <SketchCard padding="clamp(28px, 4vw, 40px) 24px" shadow="md" className="relative text-center">
            <div style={{ position: 'absolute', top: 14, right: 18, opacity: 0.6 }}>
              <Star4Point size={24} color="var(--ink)" />
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-sketch)',
                fontSize: '26px',
                fontWeight: 700,
                color: 'var(--ink)',
                marginBottom: '4px',
              }}
            >
              CONNECT WITH ME
            </h3>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
              <WavyUnderline width={140} color="var(--yellow)" />
            </div>

            {/* 3 Social Buttons */}
            <div className="flex items-center justify-center gap-8 md:gap-14 flex-wrap">
              {/* GitHub */}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    border: '2px solid var(--ink)',
                    borderRadius: '4px',
                    boxShadow: '3px 3px 0px var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--white)',
                    fontSize: '24px',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-2px, -2px)'
                    e.currentTarget.style.boxShadow = '5px 5px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--yellow-bg)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translate(0, 0)'
                    e.currentTarget.style.boxShadow = '3px 3px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--white)'
                  }}
                >
                  🐙
                </div>
                <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>
                  GitHub
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    border: '2px solid var(--ink)',
                    borderRadius: '4px',
                    boxShadow: '3px 3px 0px var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--white)',
                    fontSize: '24px',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-2px, -2px)'
                    e.currentTarget.style.boxShadow = '5px 5px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--yellow-bg)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translate(0, 0)'
                    e.currentTarget.style.boxShadow = '3px 3px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--white)'
                  }}
                >
                  💼
                </div>
                <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>
                  LinkedIn
                </span>
              </a>

              {/* LeetCode */}
              <a
                href={SOCIAL_LINKS.leetcode}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    border: '2px solid var(--ink)',
                    borderRadius: '4px',
                    boxShadow: '3px 3px 0px var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--white)',
                    fontSize: '24px',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-2px, -2px)'
                    e.currentTarget.style.boxShadow = '5px 5px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--yellow-bg)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translate(0, 0)'
                    e.currentTarget.style.boxShadow = '3px 3px 0px var(--ink)'
                    e.currentTarget.style.background = 'var(--white)'
                  }}
                >
                  ⚡
                </div>
                <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>
                  LeetCode
                </span>
              </a>
            </div>
          </SketchCard>
        </motion.div>

        {/* 3. Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="text-center flex flex-col items-center gap-5 mb-16"
        >
          <p style={{ fontSize: '16px', color: 'var(--ink)', margin: 0 }}>
            Looking for a{' '}
            <span
              style={{
                fontWeight: 700,
                borderBottom: '2px solid var(--ink)',
                paddingBottom: '1px',
                background: 'var(--yellow-bg)',
              }}
            >
              passionate developer
            </span>{' '}
            to join your engineering team?
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <SketchButton
              variant="primary"
              href={SOCIAL_LINKS.email}
              style={{
                padding: '14px 30px',
                fontSize: '15px',
                boxShadow: '5px 5px 0px var(--ink)',
              }}
            >
              SEND ME AN EMAIL ✉
            </SketchButton>

            <SketchButton
              variant="yellow"
              href={SOCIAL_LINKS.resume}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '14px 30px',
                fontSize: '15px',
                boxShadow: '5px 5px 0px var(--ink)',
              }}
            >
              DOWNLOAD RESUME 📄 ↗
            </SketchButton>
          </div>
        </motion.div>

        {/* 4. Footer Line */}
        <div
          style={{
            borderTop: '1.5px solid var(--ink)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '15px', color: 'var(--ink-mid)' }}>
            © 2026 {PROFILE_INFO.fullName} · {PROFILE_INFO.college}
          </div>
          <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-light)' }}>
            Tadepalligudem, India · 2026
          </div>
        </div>
      </div>
    </section>
  )
}
