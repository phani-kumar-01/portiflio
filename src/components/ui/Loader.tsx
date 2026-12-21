import { useEffect } from 'react'
import { useApp } from '@/context/AppContext'

export function Loader() {
  const { setLoadingComplete } = useApp()

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingComplete(true)
    }, 900)
    return () => clearTimeout(timer)
  }, [setLoadingComplete])

  return (
    <div
      className="dot-grid-red"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#ff0000',
        zIndex: 9998,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      <div
        style={{
          width: 76,
          height: 76,
          borderRadius: '50%',
          background: '#050505',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 700,
          color: '#ff0000',
          letterSpacing: '-0.02em',
          boxShadow: '0 0 42px 14px rgba(0, 0, 0, 0.55)',
          animation: 'loaderPulseRed 0.7s ease-in-out infinite alternate',
        }}
      >
        PH
      </div>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#050505',
        }}
      >
        INITIALIZING INSTRUMENT
      </div>

      <style>{`
        @keyframes loaderPulseRed {
          from { transform: scale(0.95); }
          to   { transform: scale(1.06); }
        }
      `}</style>
    </div>
  )
}
