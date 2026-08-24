import { useEffect, useRef } from 'react'
import { useApp } from '@/context/AppContext'

export function Loader() {
  const { setLoadingComplete } = useApp()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingComplete(true)
    }, 1800)
    return () => clearTimeout(timer)
  }, [setLoadingComplete])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--paper)',
        zIndex: 9998,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      {/* Logo */}
      <div
        style={{
          width: 72, height: 72,
          border: '2px solid var(--ink)',
          boxShadow: '4px 4px 0px var(--ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '3px',
          background: 'var(--white)',
          fontFamily: 'var(--font-sketch)',
          fontSize: '28px',
          fontWeight: 700,
          color: 'var(--ink)',
          animation: 'loaderPulse 0.9s ease-in-out infinite alternate',
        }}
      >
        PH
      </div>

      {/* Animated ink line */}
      <svg width="120" height="6" viewBox="0 0 120 6" fill="none">
        <rect x="0" y="2" width="120" height="2" rx="1" fill="#e5e0d8" />
        <rect
          x="0" y="2" width="120" height="2" rx="1"
          fill="var(--ink)"
          style={{ animation: 'loaderLine 1.6s ease-in-out infinite' }}
        />
      </svg>

      <p style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', color: 'var(--ink-light)' }}>
        loading notebook...
      </p>

      <style>{`
        @keyframes loaderPulse {
          from { transform: translate(0,0); box-shadow: 4px 4px 0px var(--ink); }
          to   { transform: translate(-2px,-2px); box-shadow: 6px 6px 0px var(--ink); }
        }
        @keyframes loaderLine {
          0%   { clip-path: inset(0 100% 0 0); }
          50%  { clip-path: inset(0 0% 0 0); }
          100% { clip-path: inset(0 0 0 100%); }
        }
      `}</style>
    </div>
  )
}
