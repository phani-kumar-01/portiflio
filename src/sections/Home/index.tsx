import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'
import { SketchButton } from '@/components/ui/SketchButton'

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const CURRENTLY_BUILDING = [
  { title: 'CONTROL CENTER', desc: 'Linux kernel driver, hwmon & GTK4 hardware daemon (C)', tag: 'KERNEL' },
  { title: 'LINUX MANAGER', desc: 'Native C++20 / Qt 6 system & dev cache manager', tag: 'C++ / QT6' },
  { title: 'MOCKTEST PORTAL', desc: 'Full-stack NPTEL exam engine for 300 concurrent users', tag: 'FULL-STACK' },
  { title: 'RETROBOX', desc: 'Browser-based NES emulator console in Angular & JSNES', tag: 'ANGULAR' },
]

const ENGINEERING_HIGHLIGHTS = [
  { title: 'Linux & Kernel Tooling', detail: 'Patched C hwmon driver with 15s in-kernel fan watchdog', tag: 'KERNEL' },
  { title: 'Native Desktop Apps', detail: 'C++20 / Qt 6 system manager with Polkit allow-list safety', tag: 'DESKTOP' },
  { title: 'Full-Stack Web Systems', detail: 'TypeScript & Java apps built for 300 concurrent users', tag: 'WEB' },
  { title: 'Creative & Emulation', detail: 'Angular NES emulator, Blender 3D & UI systems', tag: 'CRAFT' },
]

function playClickTick(audioCtxRef: React.MutableRefObject<AudioContext | null>, enabled: boolean, pitch = 680) {
  if (!enabled) return
  try {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      audioCtxRef.current = new AudioCtx()
    }
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') ctx.resume()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(pitch, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.03)
    gain.gain.setValueAtTime(0.06, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.04)
  } catch {
    // Audio unavailable
  }
}

export function HomeSection() {
  const [now, setNow] = useState<Date>(() => new Date())
  const [minuteOffset, setMinuteOffset] = useState(0)
  const [soundOn, setSoundOn] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const dialRef = useRef<HTMLDivElement>(null)
  const lastAngleRef = useRef<number | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const lastTickStepRef = useRef<number>(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const displayDate = new Date(now.getTime() + minuteOffset * 60_000)
  const hours = displayDate.getHours()
  const minutes = displayDate.getMinutes()
  const seconds = displayDate.getSeconds()
  const monthStr = MONTHS[displayDate.getMonth()]
  const dayStr = String(displayDate.getDate()).padStart(2, '0')
  const hourStr = String(hours).padStart(2, '0')
  const minStr = String(minutes).padStart(2, '0')

  const hourAngle = ((hours % 12) + minutes / 60) * 30
  const minuteAngle = (minutes + seconds / 60) * 6
  const secondAngle = seconds * 6

  const getPointerAngle = (clientX: number, clientY: number) => {
    const el = dialRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    lastAngleRef.current = getPointerAngle(e.clientX, e.clientY)
    playClickTick(audioCtxRef, soundOn, 520)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || lastAngleRef.current === null) return
    const angle = getPointerAngle(e.clientX, e.clientY)
    let delta = angle - lastAngleRef.current
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    lastAngleRef.current = angle
    setMinuteOffset((prev) => {
      const next = prev + delta * 0.65
      const step = Math.round(next / 3)
      if (step !== lastTickStepRef.current) {
        lastTickStepRef.current = step
        playClickTick(audioCtxRef, soundOn, 760)
      }
      return next
    })
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    lastAngleRef.current = null
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const numStyle: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 'clamp(78px, 16.5vw, 220px)',
    lineHeight: 0.78,
    letterSpacing: '-0.05em',
    color: '#050505',
    userSelect: 'none',
    pointerEvents: 'none',
    fontVariantNumeric: 'tabular-nums',
  }

  return (
    <section id="home" style={{ position: 'relative', background: '#050505' }}>
      {/* ========================================================
          STAGE 1 — PETRILLO.STUDIO FULL-VIEWPORT RED INSTRUMENT
          ======================================================== */}
      <div
        className="dot-grid-red"
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: '#ff0000',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 'clamp(14px, 2.2vw, 26px) clamp(16px, 2.6vw, 34px)',
        }}
      >
        {/* Top Row: Hour (left) · WORK (center) · Minute (right) */}
        <div className="flex items-start justify-between relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={numStyle}
          >
            {hourStr}
          </motion.div>

          <button
            onClick={() => scrollTo('projects')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: '#050505',
              padding: '4px 12px',
              transition: 'transform 0.18s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            WORK
          </button>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            style={{ ...numStyle, textAlign: 'right' }}
          >
            {minStr}
          </motion.div>
        </div>

        {/* Left Edge Vertical Full Name Badge */}
        <div
          className="hidden md:flex"
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            background: '#050505',
            color: '#f5f5f5',
            padding: '16px 8px',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
            zIndex: 20,
            userSelect: 'none',
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontFamily: 'var(--font-mono)',
              fontSize: '9.5px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: '#f5f5f5',
              whiteSpace: 'nowrap',
            }}
          >
            {PROFILE_INFO.fullName}
          </span>
        </div>

        {/* Left micro-control: Info toggle (?) */}
        <div
          className="hidden sm:flex"
          style={{
            position: 'absolute',
            left: 'clamp(44px, 5vw, 72px)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 25,
          }}
        >
          <button
            onClick={() => {
              setShowInfo(p => !p)
              playClickTick(audioCtxRef, soundOn, 600)
            }}
            aria-label="Toggle info panel"
            title="About this instrument"
            style={{
              width: 30,
              height: 30,
              borderRadius: '6px',
              border: 'none',
              background: '#050505',
              color: '#ff0000',
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ?
          </button>
        </div>

        {/* Right micro-controls: Sound toggle + Reset clock */}
        <div
          className="hidden sm:flex flex-col gap-5"
          style={{
            position: 'absolute',
            right: 'clamp(16px, 2.5vw, 32px)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 25,
          }}
        >
          <button
            onClick={() => {
              const next = !soundOn
              setSoundOn(next)
              if (next) playClickTick(audioCtxRef, true, 880)
            }}
            aria-label={soundOn ? 'Mute dial sound' : 'Enable dial sound'}
            title={soundOn ? 'Sound ON (click to mute)' : 'Sound OFF (click to enable)'}
            style={{
              width: 30,
              height: 30,
              borderRadius: '6px',
              border: 'none',
              background: '#050505',
              color: soundOn ? '#ffffff' : '#ff0000',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {soundOn ? '♪' : '∅'}
          </button>
          <button
            onClick={() => {
              setMinuteOffset(0)
              playClickTick(audioCtxRef, soundOn, 480)
            }}
            aria-label="Reset clock to live time"
            title="Reset dial to live time"
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              border: 'none',
              background: '#050505',
              color: '#ff0000',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ↺
          </button>
        </div>

        {/* Info Popover */}
        <AnimatePresence>
          {showInfo && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              style={{
                position: 'absolute',
                left: 'clamp(82px, 8vw, 114px)',
                top: '50%',
                transform: 'translateY(-50%)',
                background: '#050505',
                color: '#f5f5f5',
                border: '1px solid rgba(255,0,0,0.45)',
                borderRadius: '6px',
                padding: '16px 18px',
                maxWidth: 260,
                zIndex: 30,
                boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#ff0000', letterSpacing: '0.14em', marginBottom: '6px' }}>
                // DRAG DIAL TO SCRUB TIME
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
                {PROFILE_INFO.name}
              </div>
              <div style={{ fontSize: '12px', color: '#a8a8a8', lineHeight: 1.5 }}>
                {PROFILE_INFO.degree} at {PROFILE_INFO.college} ({PROFILE_INFO.batch}). {PROFILE_INFO.location}.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTERPIECE: Draggable Radial Black Clock Disc with Red Aura */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          {/* Soft feathered dark-to-red aura halo */}
          <div
            style={{
              width: 'clamp(340px, 52vw, 680px)',
              height: 'clamp(340px, 52vw, 680px)',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #000000 32%, rgba(0,0,0,0.92) 44%, rgba(0,0,0,0.42) 58%, rgba(255,0,0,0) 74%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Interactive Draggable Clock Core */}
            <div
              ref={dialRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              title="Drag to spin the clock dial"
              style={{
                width: 'clamp(220px, 31vw, 390px)',
                height: 'clamp(220px, 31vw, 390px)',
                borderRadius: '50%',
                position: 'relative',
                pointerEvents: 'auto',
                cursor: isDragging ? 'grabbing' : 'grab',
                touchAction: 'none',
              }}
            >
              {/* Subtle 4 cardinal red tick dots */}
              {[0, 90, 180, 270].map((deg) => (
                <div
                  key={deg}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transform: `rotate(${deg}deg)`,
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      background: '#ff0000',
                      margin: '14% auto 0',
                    }}
                  />
                </div>
              ))}

              {/* Hour hand */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 2.5,
                  height: '28%',
                  background: '#ff0000',
                  transformOrigin: '50% 0%',
                  transform: `translate(-50%, 0) rotate(${hourAngle + 180}deg)`,
                  borderRadius: '2px',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ position: 'absolute', bottom: -3, left: '50%', transform: 'translateX(-50%)', width: 7, height: 7, borderRadius: '50%', background: '#ff0000' }} />
              </div>

              {/* Minute hand */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 2,
                  height: '38%',
                  background: '#ff0000',
                  transformOrigin: '50% 0%',
                  transform: `translate(-50%, 0) rotate(${minuteAngle + 180}deg)`,
                  borderRadius: '2px',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ position: 'absolute', bottom: -3, left: '50%', transform: 'translateX(-50%)', width: 6, height: 6, borderRadius: '50%', background: '#ff0000' }} />
              </div>

              {/* Second hand */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 1.5,
                  height: '44%',
                  background: 'rgba(255, 0, 0, 0.78)',
                  transformOrigin: '50% 0%',
                  transform: `translate(-50%, 0) rotate(${secondAngle + 180}deg)`,
                  pointerEvents: 'none',
                }}
              />

              {/* Center pivot dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#ff0000',
                  boxShadow: '0 0 12px rgba(255,0,0,0.8)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Month (left) · ↓ (center) · Day (right) */}
        <div className="flex items-end justify-between relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            style={numStyle}
          >
            {monthStr}
          </motion.div>

          <button
            onClick={() => scrollTo('studio-intro')}
            aria-label="Scroll to overview"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#050505',
              fontSize: '20px',
              fontWeight: 700,
              padding: '6px 12px',
              animation: 'floatDoodle 2.6s ease-in-out infinite',
            }}
          >
            ↓
          </button>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            style={{ ...numStyle, textAlign: 'right' }}
          >
            {dayStr}
          </motion.div>
        </div>
      </div>

      {/* ========================================================
          STAGE 2 — BLACK DOCK BAR (HOME · WORK · GH / IN / CV)
          ======================================================== */}
      <div
        style={{
          height: 64,
          background: '#050505',
          borderBottom: '1px solid rgba(255, 0, 0, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(16px, 2.8vw, 36px)',
        }}
      >
        <button
          onClick={() => scrollTo('home')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            color: 'var(--red)',
            letterSpacing: '0.02em',
          }}
        >
          HOME
        </button>

        <button
          onClick={() => scrollTo('projects')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            color: 'var(--red)',
            letterSpacing: '0.02em',
          }}
        >
          WORK
        </button>

        <div className="flex items-center gap-2">
          {[
            { label: 'GH', href: SOCIAL_LINKS.github, title: 'GitHub' },
            { label: 'IN', href: SOCIAL_LINKS.linkedin, title: 'LinkedIn' },
            { label: 'CV', href: SOCIAL_LINKS.resume, title: 'Resume' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              title={item.title}
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'var(--red)',
                color: '#050505',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* ========================================================
          STAGE 3 — STUDIO INTRO BAND (APERTURE BADGES + DATA)
          ======================================================== */}
      <div
        id="studio-intro"
        className="dot-grid-dark"
        style={{
          backgroundColor: '#050505',
          padding: 'clamp(72px, 10vh, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="container">
          {/* Iconic Petrillo Split: 3 Aperture Marks (Left) + Bold Red Intro (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="aperture-ring" />
                <div className="aperture-halo" />
                <div className="aperture-block" />
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 14px',
                  background: 'rgba(255, 0, 0, 0.08)',
                  border: '1px solid rgba(255, 0, 0, 0.35)',
                  borderRadius: '4px',
                  width: 'fit-content',
                }}
              >
                <span className="anim-pulse-red" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--red)', display: 'inline-block' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, color: '#f5f5f5', letterSpacing: '0.06em' }}>
                  OPEN TO: Software Engineering Internships
                </span>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-mid)', lineHeight: 1.8 }}>
                <div>{PROFILE_INFO.college}</div>
                <div>{PROFILE_INFO.degree} · {PROFILE_INFO.batch}</div>
                <div style={{ color: 'var(--red)' }}>{PROFILE_INFO.location}</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 flex flex-col items-start gap-5"
            >
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(42px, 6.2vw, 78px)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 0.94,
                  color: 'var(--red)',
                  textTransform: 'uppercase',
                }}
              >
                PHANI.DEV
              </h1>

              <p
                style={{
                  fontSize: 'clamp(19px, 2.2vw, 24px)',
                  fontWeight: 500,
                  color: 'var(--ink)',
                  lineHeight: 1.4,
                  maxWidth: 640,
                }}
              >
                {PROFILE_INFO.statement}
              </p>

              <p style={{ fontSize: '15px', color: 'var(--ink-mid)', lineHeight: 1.7, maxWidth: 600 }}>
                Currently building Linux hardware drivers, C++ desktop tools, full-stack TypeScript &amp; Java platforms, and browser-based emulation. {PROFILE_INFO.tagline}
              </p>

              <div className="flex items-center gap-3 flex-wrap pt-2">
                <SketchButton variant="primary" onClick={() => scrollTo('projects')}>
                  View Projects →
                </SketchButton>
                <SketchButton variant="yellow" href={SOCIAL_LINKS.resume} target="_blank" rel="noreferrer">
                  Resume ↗
                </SketchButton>
                <SketchButton variant="default" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </SketchButton>
              </div>
            </motion.div>
          </div>

          {/* Currently Building + Code Readout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CURRENTLY_BUILDING.map((item, idx) => (
                <div
                  key={idx}
                  className="studio-card"
                  style={{ padding: '24px' }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="sketch-tag sketch-tag-yellow">{item.tag}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '0.12em' }}>
                      ● ACTIVE
                    </span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--ink-mid)', lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Monospace Code Instrument Panel */}
            <div
              className="lg:col-span-4 studio-card flex flex-col justify-center"
              style={{ padding: '24px', background: '#090909', borderColor: 'rgba(255, 0, 0, 0.3)' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  paddingBottom: '12px',
                  marginBottom: '14px',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.1em' }}>
                  phani.config.ts
                </span>
                <div className="flex gap-1.5">
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red)' }} />
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                </div>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', lineHeight: 1.85, color: '#e5e5e5' }}>
                <div><span style={{ color: '#6e6e6e' }}>// B.Tech IT · Systems &amp; Full-Stack</span></div>
                <div><span style={{ color: '#ff2626' }}>const</span> developer = &#123;</div>
                <div style={{ paddingLeft: '14px' }}><span style={{ color: '#8a8a8a' }}>name:</span> <span style={{ color: '#f5f5f5' }}>"Phani Kumar"</span>,</div>
                <div style={{ paddingLeft: '14px' }}><span style={{ color: '#8a8a8a' }}>stack:</span> [<span style={{ color: '#f5f5f5' }}>"C/C++"</span>, <span style={{ color: '#f5f5f5' }}>"Java"</span>, <span style={{ color: '#f5f5f5' }}>"TypeScript"</span>],</div>
                <div style={{ paddingLeft: '14px' }}><span style={{ color: '#8a8a8a' }}>focus:</span> <span style={{ color: '#f5f5f5' }}>"Linux Systems &amp; Full-Stack"</span>,</div>
                <div style={{ paddingLeft: '14px' }}><span style={{ color: '#8a8a8a' }}>status:</span> <span style={{ background: '#ff0000', color: '#050505', padding: '1px 6px', fontWeight: 700 }}>"Shipping Real Code"</span></div>
                <div>&#125;;</div>
              </div>
            </div>
          </div>

          {/* Engineering Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGINEERING_HIGHLIGHTS.map((item, idx) => (
              <div
                key={idx}
                className="studio-card"
                style={{ padding: '22px', background: '#080808' }}
              >
                <div className="sketch-tag sketch-tag-filled mb-3" style={{ fontSize: '9.5px' }}>{item.tag}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)', lineHeight: 1.5 }}>
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
