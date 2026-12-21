import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'

const NAV_ITEMS = [
  { label: 'Home',     id: 'home' },
  { label: 'Work',     id: 'projects' },
  { label: 'About',    id: 'about' },
  { label: 'Skills',   id: 'skills' },
  { label: 'Journey',  id: 'journey' },
  { label: 'Media',    id: 'beyond' },
  { label: 'Contact',  id: 'contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen]        = useState(false)
  const [activeSection, setActive] = useState('home')
  const [scrolled, setScrolled]    = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      const isHomeRoute = location.pathname === '/'
      const threshold = isHomeRoute ? window.innerHeight * 0.85 : 24
      setScrolled(window.scrollY > threshold)

      const ids = NAV_ITEMS.map(n => n.id)
      const scrollPos = window.scrollY + window.innerHeight * 0.35
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= scrollPos) {
          setActive(ids[i])
          break
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const scrollTo = (id: string) => {
    setIsOpen(false)
    setActive(id)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 8000,
          padding: '14px clamp(18px, 3vw, 40px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: scrolled ? 'rgba(5, 5, 5, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255, 0, 0, 0.25)' : '1px solid transparent',
          transition: 'background 0.28s ease, border-color 0.28s ease, opacity 0.28s ease',
          pointerEvents: scrolled || location.pathname !== '/' ? 'auto' : 'none',
          opacity: scrolled || location.pathname !== '/' ? 1 : 0,
        }}
      >
        {/* Left: HOME / Brand */}
        <button
          onClick={() => scrollTo('home')}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            color: 'var(--red)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--red)',
              display: 'inline-block',
            }}
          />
          PHANI.DEV
        </button>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: isActive ? 'var(--red)' : 'var(--ink-mid)',
                  padding: '4px 0',
                  position: 'relative',
                  transition: 'color 0.18s ease',
                }}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="studio-nav-dot"
                    style={{
                      position: 'absolute',
                      bottom: -2,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      background: 'var(--red)',
                    }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right: Circular Red Action Badges (GH / IN / CV) */}
        <div className="hidden md:flex items-center gap-2">
          {[
            { label: 'GH', href: SOCIAL_LINKS.github, title: 'GitHub Profile' },
            { label: 'IN', href: SOCIAL_LINKS.linkedin, title: 'LinkedIn Profile' },
            { label: 'CV', href: SOCIAL_LINKS.resume, title: 'Resume' },
          ].map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              target="_blank"
              rel="noreferrer"
              title={btn.title}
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
                letterSpacing: '0.02em',
                transition: 'transform 0.18s ease, background 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ffffff'
                e.currentTarget.style.transform = 'scale(1.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--red)'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              {btn.label}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(p => !p)}
          aria-label="Toggle menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            border: '1px solid var(--red)',
            background: '#050505',
            borderRadius: '6px',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <span style={{ width: 16, height: 1.5, background: 'var(--red)', display: 'block', transition: 'all 0.2s', transform: isOpen ? 'rotate(45deg) translate(4px, 5px)' : 'none' }} />
          <span style={{ width: 16, height: 1.5, background: 'var(--red)', display: 'block', transition: 'all 0.2s', opacity: isOpen ? 0 : 1 }} />
          <span style={{ width: 16, height: 1.5, background: 'var(--red)', display: 'block', transition: 'all 0.2s', transform: isOpen ? 'rotate(-45deg) translate(4px, -5px)' : 'none' }} />
        </button>
      </header>

      {/* Mobile floating menu trigger when on top of red hero */}
      {!scrolled && location.pathname === '/' && (
        <button
          className="md:hidden"
          onClick={() => setIsOpen(p => !p)}
          aria-label="Open menu"
          style={{
            position: 'fixed',
            top: 14,
            right: 16,
            zIndex: 8100,
            width: 38,
            height: 38,
            borderRadius: '6px',
            background: '#050505',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <span style={{ width: 16, height: 1.5, background: 'var(--red)', display: 'block' }} />
          <span style={{ width: 16, height: 1.5, background: 'var(--red)', display: 'block' }} />
        </button>
      )}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="dot-grid-dark"
            style={{
              position: 'fixed',
              inset: 0,
              background: '#050505',
              zIndex: 8200,
              padding: '28px 28px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderLeft: '1px solid var(--red)',
              overflowY: 'auto',
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-10">
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--red)' }}>
                  PHANI.DEV
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid var(--red)',
                    background: 'transparent',
                    color: 'var(--red)',
                    fontSize: '18px',
                    cursor: 'pointer',
                  }}
                >
                  ×
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => scrollTo(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.08)',
                      textAlign: 'left',
                      fontFamily: 'var(--font-display)',
                      fontSize: '32px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '-0.02em',
                      color: activeSection === item.id ? 'var(--red)' : 'var(--ink)',
                      padding: '10px 0',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,0,0,0.3)', paddingTop: '20px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px' }}>
                {PROFILE_INFO.fullName}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-mid)', marginBottom: '12px' }}>
                {PROFILE_INFO.college} ({PROFILE_INFO.batch}) · {PROFILE_INFO.location}
              </div>
              <div className="flex gap-2">
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="sketch-btn sketch-btn-primary" style={{ padding: '7px 14px' }}>GH ↗</a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="sketch-btn" style={{ padding: '7px 14px' }}>IN ↗</a>
                <a href={SOCIAL_LINKS.resume} target="_blank" rel="noreferrer" className="sketch-btn" style={{ padding: '7px 14px' }}>CV ↗</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
