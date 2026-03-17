'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const LINES = [
  { prefix: '$ ', text: 'whoami', delay: 400 },
  { prefix: '> ', text: 'Troydon Luicien', delay: 900, highlight: true },
  { prefix: '$ ', text: 'cat role.txt', delay: 1500 },
  { prefix: '> ', text: 'Full-Stack Developer | Cloud & AI Specialist', delay: 2000, highlight: true },
  { prefix: '$ ', text: 'cat location.txt', delay: 2700 },
  { prefix: '> ', text: 'West Auckland, New Zealand 🇳🇿', delay: 3200, highlight: true },
]

function TypedLine({ text, speed = 38 }: { text: string; speed?: number }) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      setShown(text.slice(0, i + 1))
      i++
      if (i >= text.length) clearInterval(t)
    }, speed)
    return () => clearInterval(t)
  }, [text, speed])
  return <>{shown}</>
}

const STATS = [
  { val: '7+', label: 'Years Coding' },
  { val: '3+', label: 'Years Professional' },
  { val: '4', label: 'Companies' },
  { val: '2', label: 'AWS Certs' },
]

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState<number[]>([])

  useEffect(() => {
    LINES.forEach((line, i) => {
      setTimeout(() => setVisibleLines(prev => [...prev, i]), line.delay)
    })
  }, [])

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: '100px 40px 60px',
      maxWidth: '1200px', margin: '0 auto', position: 'relative',
    }}>
      {/* Glow orb */}
      <div style={{
        position: 'absolute', top: '20%', right: '-10%', width: '600px', height: '600px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        {/* Left: main copy */}
        <div>
          <div className="sec-label anim-1" style={{ marginBottom: '20px' }}>
            ▶ Available for opportunities
          </div>

          <h1 className="anim-2" style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(3rem, 6vw, 5.5rem)', lineHeight: 1.0,
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '8px',
          }}>
            Troydon<br />
            <span style={{ color: 'var(--cyan)', textShadow: '0 0 40px rgba(0,212,255,0.3)' }}>Luicien</span>
          </h1>

          <p className="anim-3" style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem',
            color: 'var(--text-muted)', marginBottom: '32px', lineHeight: 1.8,
          }}>
            Full-Stack Developer · Cloud · AI
          </p>

          <p className="anim-3" style={{
            color: 'var(--text-muted)', fontSize: '1rem',
            lineHeight: 1.8, maxWidth: '440px', marginBottom: '40px',
          }}>
            Developer with <span style={{ color: 'var(--cyan)' }}>7 years of experience</span> building robust
            software — from .NET backends to React frontends, Azure Functions to AWS pipelines.
            Passionate about cloud, AI, and clean architecture.
          </p>

          <div className="anim-4" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#experience" className="btn-primary">
              <span>View Experience</span>
              <span>→</span>
            </a>
            <Link href="/projects" className="btn-primary" style={{ background: 'transparent', borderColor: 'var(--cyan)', color: 'var(--cyan)' }}>
              <span>▶ Projects</span>
            </Link>
            <a href="#contact" className="btn-ghost">
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Social links */}
          <div className="anim-5" style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
            {[
              { label: 'GitHub', href: 'https://github.com/TroydonAnaboIic' },
              { label: 'Portfolio', href: 'https://troydonportfolio.azurewebsites.net' },
              { label: 'Email', href: 'mailto:tluicien@yahoo.co.nz' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                className="ul-link"
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--text-muted)', textDecoration: 'none' }}>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Right: terminal */}
        <div className="anim-3 hide-mobile">
          {/* Terminal window */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '8px', overflow: 'hidden',
            boxShadow: '0 0 60px rgba(0,212,255,0.08)',
          }}>
            {/* Title bar */}
            <div style={{
              background: 'var(--surface2)', padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: '8px',
              borderBottom: '1px solid var(--border)',
            }}>
              {['#ff5f56','#ffbd2e','#27c93f'].map((c, i) => (
                <span key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, display: 'block' }} />
              ))}
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                troydon@portfolio ~ zsh
              </span>
            </div>
            {/* Terminal body */}
            <div style={{ padding: '24px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', lineHeight: 2 }}>
              {LINES.map((line, i) => (
                visibleLines.includes(i) && (
                  <div key={i} style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ color: line.highlight ? 'var(--green)' : 'var(--cyan)', opacity: 0.7 }}>{line.prefix}</span>
                    <span style={{ color: line.highlight ? 'var(--text)' : 'rgba(226,232,240,0.5)' }}>
                      {i === visibleLines[visibleLines.length - 1]
                        ? <TypedLine text={line.text} />
                        : line.text}
                    </span>
                  </div>
                )
              ))}
              {visibleLines.length === LINES.length && (
                <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                  <span style={{ color: 'var(--cyan)', opacity: 0.7 }}>$ </span>
                  <span className="blink" style={{ color: 'var(--cyan)' }}>█</span>
                </div>
              )}
            </div>
          </div>

          {/* Stats below terminal */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', marginTop: '2px' }}>
            {STATS.map(s => (
              <div key={s.label} style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                padding: '16px 12px', textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: 'var(--cyan)' }}>{s.val}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
      }}>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: 'var(--text-dim)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>scroll</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          #home > div > div:first-child { grid-column: 1 / -1; }
          #home > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
