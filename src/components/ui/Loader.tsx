import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useApp } from '@/context/AppContext'

const STEPS = [
  { num: '01', label: 'LOADING ASSETS' },
  { num: '02', label: 'INITIALIZING WORLD' },
  { num: '03', label: 'CONNECTING PROJECTS' },
  { num: '04', label: 'READY' },
]

export function Loader() {
  const { setLoadingComplete } = useApp()
  const [progress, setProgress] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [titleVisible, setTitleVisible] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Show PH. title
    setTimeout(() => setTitleVisible(true), 200)

    // Simulate loading progress
    const duration = 3200
    const startTime = Date.now()

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const p = Math.min(100, (elapsed / duration) * 100)
      setProgress(Math.floor(p))

      // Step updates
      if (p >= 25 && stepIdx < 1) setStepIdx(1)
      if (p >= 55 && stepIdx < 2) setStepIdx(2)
      if (p >= 85 && stepIdx < 3) setStepIdx(3)

      if (p >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          // Dissolve out
          gsap.to(overlayRef.current, {
            opacity: 0,
            y: -30,
            duration: 1,
            ease: 'power3.inOut',
            onComplete: () => setLoadingComplete(true),
          })
        }, 600)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div ref={overlayRef} className="loader-overlay">
      {/* Particles */}
      <LoaderParticles />

      {/* Logo */}
      <div
        className="text-center"
        style={{
          opacity: titleVisible ? 1 : 0,
          transform: titleVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div
          className="font-black mb-2"
          style={{
            fontSize: 'clamp(64px, 10vw, 120px)',
            letterSpacing: '-0.03em',
            color: '#fff',
            lineHeight: 1,
          }}
        >
          PH<span style={{ color: 'var(--pink-anime)' }}>.</span>
        </div>
      </div>

      {/* Steps */}
      <div className="mt-12 w-64 text-left">
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className="flex items-center gap-3 mb-3"
            style={{
              opacity: i <= stepIdx ? 1 : 0.2,
              transition: 'opacity 0.4s ease',
            }}
          >
            <span style={{ fontSize: '10px', color: 'var(--lavender)', fontWeight: 700, letterSpacing: '0.1em' }}>
              {step.num}
            </span>
            <span style={{ fontSize: '11px', color: '#fff', letterSpacing: '0.15em', fontWeight: 500 }}>
              {step.label}
            </span>
            {i === stepIdx && i < 3 && (
              <span style={{ color: 'var(--pink-anime)', fontSize: '10px' }}>●</span>
            )}
            {i < stepIdx && (
              <span style={{ color: 'var(--lavender)', fontSize: '10px' }}>✓</span>
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div
        className="mt-8"
        style={{ width: '256px', height: '1px', background: 'rgba(255,255,255,0.1)', borderRadius: '1px' }}
      >
        <div
          ref={progressRef}
          style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--blue-electric), var(--pink-anime))',
            borderRadius: '1px',
            transition: 'width 0.1s linear',
          }}
        />
      </div>
      <div
        className="mt-2"
        style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', fontWeight: 600 }}
      >
        {progress}%
      </div>
    </div>
  )
}

function LoaderParticles() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            borderRadius: '50%',
            background: [
              'var(--blue-electric)',
              'var(--lavender)',
              'var(--pink-anime)',
              'rgba(255,255,255,0.4)',
            ][Math.floor(Math.random() * 4)],
            animation: `float ${3 + Math.random() * 4}s ease-in-out ${Math.random() * 2}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
