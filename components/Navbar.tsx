'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const links = [
  { label: 'About', href: '/#about', page: false },
  { label: 'Experience', href: '/#experience', page: false },
  { label: 'Projects', href: '/projects', page: true },
  { label: 'Skills', href: '/#skills', page: false },
  { label: 'Certifications', href: '/#certs', page: false },
  { label: 'Contact', href: '/#contact', page: false },
]


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('about')
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Scrollspy for section highlighting
  useEffect(() => {
    if (pathname !== '/') return
    const sectionIds = links.filter(l => !l.page).map(l => l.href.replace('#', ''))
    const handleScroll = () => {
      let found = 'about'
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) found = sectionIds[i]
        }
      }
      setActiveSection(found)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const S: Record<string, React.CSSProperties> = {
    header: {
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '12px 40px' : '24px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(8,12,16,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.4s ease',
    },
    logo: {
      fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem',
      color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.02em',
      display: 'flex', alignItems: 'center', gap: '8px',
    },
    dot: { width: '8px', height: '8px', background: 'var(--cyan)', borderRadius: '50%', boxShadow: '0 0 8px var(--cyan)' },
    nav: { display: 'flex', gap: '32px', alignItems: 'center' },
    link: {
      fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
      letterSpacing: '0.08em', color: 'var(--text-muted)', textDecoration: 'none',
      textTransform: 'uppercase' as const, transition: 'color 0.2s',
    },
  }

  return (
    <header style={S.header}>
      <Link href="/" style={S.logo}>
        <span style={S.dot} />
        <span>TL<span style={{ color: 'var(--cyan)' }}>.dev</span></span>
      </Link>

      {/* Desktop */}
      <nav style={S.nav} className="hide-mobile">
        {links.map(l => {
          // Highlight logic
          let isActive = false
          if (l.page) {
            isActive = pathname === l.href
          } else if (pathname === '/') {
            isActive = activeSection === l.href.replace('#', '')
          }
          return l.page ? (
            <Link
              key={l.label}
              href={l.href}
              style={{
                ...S.link,
                color: isActive ? 'white' : S.link.color,
                borderBottom: isActive ? '2px solid var(--cyan)' : 'none',
                paddingBottom: '2px',
                background: isActive ? 'rgba(0,212,255,0.18)' : undefined,
                borderRadius: isActive ? '6px' : undefined,
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'white')}
              onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = isActive ? 'white' : 'var(--cyan)')}
            >
              {l.label}
            </Link>
          ) : (
            <Link
              key={l.label}
              href={l.href}
              style={{
                ...S.link,
                color: isActive ? 'var(--cyan)' : S.link.color,
                fontWeight: isActive ? 700 : undefined,
                borderBottom: isActive ? '2px solid var(--cyan)' : undefined,
                background: isActive ? 'rgba(0,212,255,0.10)' : undefined,
                borderRadius: isActive ? '6px' : undefined,
              }}
              className="ul-link"
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = isActive ? 'var(--cyan)' : 'var(--text-muted)')}
            >
              {l.label}
            </Link>
          )
        })}
        <a
          href="https://github.com/TroydonAnaboIic"
          target="_blank" rel="noreferrer"
          style={{ ...S.link, color: 'var(--cyan)', border: '1px solid rgba(0,212,255,0.3)', padding: '7px 16px' }}
        >GitHub ↗</a>
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(!open)}
        style={{ background: 'none', border: 'none', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
        className="mobile-hamburger"
        aria-label="Menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{ display: 'block', width: '22px', height: '1.5px', background: 'var(--cyan)', transition: 'all 0.3s',
            opacity: open && i===1 ? 0 : 1,
            transform: open && i===0 ? 'rotate(45deg) translate(4.5px, 4.5px)' : open && i===2 ? 'rotate(-45deg) translate(4.5px,-4.5px)' : 'none'
          }} />
        ))}
      </button>

      {open && (
        <div style={{ position:'fixed', inset:0, background:'var(--bg)', display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:'40px', zIndex:999 }}>
          {links.map(l => (
            l.page ? (
              <Link key={l.label} href={l.href} onClick={()=>setOpen(false)}
                style={{ fontFamily:'Syne,sans-serif', fontSize:'2rem', fontWeight:700, color:'var(--cyan)', textDecoration:'none' }}>
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} onClick={()=>setOpen(false)}
                style={{ fontFamily:'Syne,sans-serif', fontSize:'2rem', fontWeight:700, color:'var(--text)', textDecoration:'none' }}>
                {l.label}
              </a>
            )
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
