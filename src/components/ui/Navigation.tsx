import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { InkUnderline } from '@/components/ui/Doodles'
import { SOCIAL_LINKS, PROFILE_INFO } from '@/config/socials'
import { getAssetUrl } from '@/utils/asset'
import { initRandomTheme } from '@/utils/theme'

const NAV_ITEMS = [
  { label: 'Home',       id: 'home' },
  { label: 'Projects',   id: 'projects' },
  { label: 'About',      id: 'about' },
  { label: 'Skills',     id: 'skills' },
  { label: 'Experience', id: 'journey' },
  { label: 'Media',      id: 'beyond' },
  { label: 'Contact',    id: 'contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen]           = useState(false)
  const [activeSection, setActive]    = useState('home')
  const [scrolled, setScrolled]       = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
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
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    setIsOpen(false)
    setActive(id)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 350)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* ── Header ── */}
      <header
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 8000,
          padding: '12px clamp(16px, 4vw, 50px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: scrolled ? 'rgba(248, 246, 241, 0.95)' : 'var(--paper)',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          borderBottom: '1.5px solid var(--ink)',
          transition: 'background 0.3s ease',
        }}
      >
        {/* Logo box */}
        <motion.button
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => scrollTo('home')}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div
            style={{
              width: 42, height: 42,
              border: 'var(--border-regular)',
              boxShadow: 'var(--shadow-xs)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '6px',
              background: 'var(--white)',
              overflow: 'hidden',
              transition: 'box-shadow 0.15s ease, transform 0.15s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-sm)'
              ;(e.currentTarget as HTMLDivElement).style.transform = 'translate(-1px,-1px)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-xs)'
              ;(e.currentTarget as HTMLDivElement).style.transform = 'translate(0,0)'
            }}
          >
            <img
              src={getAssetUrl('/assets/brand/phani_brand_logo.png')}
              alt="Phani Kumar Logo"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
            <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '18px', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.1 }}>
              Phani<span style={{ color: 'var(--yellow-dark)' }}>.dev</span>
            </span>
            <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--ink-light)', letterSpacing: '0.04em' }}>
              Sasi IT · 2024–2028
            </span>
          </div>
        </motion.button>

        {/* Desktop nav + Action Links */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.04 * idx }}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-nav)',
                    fontSize: '20px',
                    fontWeight: isActive ? 700 : 600,
                    color: isActive ? 'var(--ink)' : 'var(--ink-mid)',
                    padding: '2px 4px',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0px',
                    lineHeight: 1.1,
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.div layoutId="nav-underline" transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
                      <InkUnderline width={item.label.length * 8} color="var(--yellow)" thickness={3.5} />
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </nav>

          <div style={{ height: '20px', width: '1px', background: 'var(--ink-light)', opacity: 0.5 }} />

          {/* Social Links & Dynamic Theme Palette Shuffle Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => initRandomTheme()}
              title="Shuffle Color Theme (Blue, Green, Red, Orange, Purple, Yellow)"
              style={{
                fontSize: '14px',
                fontWeight: 700,
                padding: '4px 8px',
                border: '1.5px solid var(--ink)',
                borderRadius: '3px',
                background: 'var(--yellow)',
                color: 'var(--ink)',
                boxShadow: '2px 2px 0px var(--ink)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              🎨 <span style={{ fontFamily: 'var(--font-sketch)', fontSize: '13px' }}>Theme</span>
            </button>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub Profile"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                fontFamily: 'var(--font-sketch)',
                padding: '4px 10px',
                border: '1.5px solid var(--ink)',
                borderRadius: '3px',
                background: 'var(--white)',
                color: 'var(--ink)',
                boxShadow: '2px 2px 0px var(--ink)',
                textDecoration: 'none',
              }}
            >
              GitHub ↗
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn Profile"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                fontFamily: 'var(--font-sketch)',
                padding: '4px 10px',
                border: '1.5px solid var(--ink)',
                borderRadius: '3px',
                background: 'var(--yellow-bg)',
                color: 'var(--ink)',
                boxShadow: '2px 2px 0px var(--ink)',
                textDecoration: 'none',
              }}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Medium Screen Desktop Nav (without social pills) */}
        <nav className="hidden md:flex lg:hidden items-center gap-5">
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
                  fontFamily: 'var(--font-nav)',
                  fontSize: '19px',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? 'var(--ink)' : 'var(--ink-mid)',
                }}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(p => !p)}
          aria-label="Toggle menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 42, height: 42,
            border: 'var(--border-thin)',
            boxShadow: 'var(--shadow-xs)',
            background: 'var(--white)',
            borderRadius: '3px',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: '5px',
            padding: '10px',
          }}
        >
          <span style={{ width: 18, height: 2, background: 'var(--ink)', borderRadius: 1, display: 'block', transition: 'all 0.2s', transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <span style={{ width: 18, height: 2, background: 'var(--ink)', borderRadius: 1, display: 'block', transition: 'all 0.2s', opacity: isOpen ? 0 : 1 }} />
          <span style={{ width: 18, height: 2, background: 'var(--ink)', borderRadius: 1, display: 'block', transition: 'all 0.2s', transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'var(--paper)',
              zIndex: 7900,
              padding: '76px 28px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderLeft: '2px solid var(--ink)',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '14px', color: 'var(--ink-light)', marginBottom: '16px' }}>
                — navigation
              </div>
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontFamily: 'var(--font-sketch)',
                    fontSize: '32px',
                    fontWeight: 700,
                    color: activeSection === item.id ? 'var(--ink)' : 'var(--ink-mid)',
                    padding: '6px 0',
                    cursor: 'pointer',
                    borderBottom: activeSection === item.id ? '2px solid var(--yellow)' : '1px solid transparent',
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div style={{ borderTop: '1.5px solid var(--ink)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontFamily: 'var(--font-sketch)', fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>
                {PROFILE_INFO.fullName}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)' }}>
                🎓 {PROFILE_INFO.college} ({PROFILE_INFO.batch})
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink-mid)' }}>
                📍 India · 📞 {SOCIAL_LINKS.phoneRaw}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-mid)', wordBreak: 'break-all' }}>
                ✉️ {SOCIAL_LINKS.emailRaw}
              </div>

              <div className="flex gap-2 mt-2 flex-wrap">
                <button
                  onClick={() => initRandomTheme()}
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-sketch)',
                    padding: '4px 10px',
                    border: '1.5px solid var(--ink)',
                    borderRadius: '3px',
                    background: 'var(--yellow)',
                    color: 'var(--ink)',
                    boxShadow: '2px 2px 0px var(--ink)',
                    cursor: 'pointer',
                  }}
                >
                  🎨 Shuffle Theme
                </button>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-sketch)',
                    padding: '4px 10px',
                    border: '1.5px solid var(--ink)',
                    borderRadius: '3px',
                    background: 'var(--white)',
                    color: 'var(--ink)',
                    boxShadow: '2px 2px 0px var(--ink)',
                    textDecoration: 'none',
                  }}
                >
                  GitHub ↗
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-sketch)',
                    padding: '4px 10px',
                    border: '1.5px solid var(--ink)',
                    borderRadius: '3px',
                    background: 'var(--yellow)',
                    color: 'var(--ink)',
                    boxShadow: '2px 2px 0px var(--ink)',
                    textDecoration: 'none',
                  }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
