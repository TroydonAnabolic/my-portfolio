'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { PROJECTS } from '@/data/projects'

const FEATURED = PROJECTS.slice(0, 3)

export default function ProjectsTeaser() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ob = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => ob.observe(el))
    return () => ob.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} style={{ padding: '120px 40px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '64px' }}>
        <div>
          <div className="sec-label" style={{ marginBottom: '12px' }}>03 // projects</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
            Featured <span style={{ color: 'var(--cyan)' }}>Work</span>
          </h2>
        </div>
        <Link href="/projects" style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
          color: 'var(--cyan)', textDecoration: 'none', letterSpacing: '0.08em',
          border: '1px solid rgba(0,212,255,0.35)', padding: '10px 20px',
          transition: 'all 0.25s', display: 'inline-flex', alignItems: 'center', gap: '8px',
        }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = 'rgba(0,212,255,0.08)' }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = 'transparent' }}
        >
          All Projects ↗
        </Link>
      </div>

      {/* 3 featured cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2px', marginBottom: '48px' }}>
        {FEATURED.map((p, i) => (
          <div key={p.id} className="reveal card" style={{ transitionDelay: `${i * 0.1}s`, padding: '32px', borderTop: `3px solid ${p.color}` }}>
            {/* Category + year */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem',
                padding: '3px 10px', background: `${p.color}18`, border: `1px solid ${p.color}44`,
                color: p.color, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>{p.category}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: 'var(--text-dim)' }}>{p.year}</span>
            </div>

            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)', marginBottom: '8px' }}>
              {p.title}
            </h3>
            <p style={{ fontSize: '0.78rem', fontStyle: 'italic', color: p.color, marginBottom: '14px' }}>{p.tagline}</p>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '24px' }}>
              {p.summary}
            </p>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
              {p.tags.slice(0, 4).map(t => (
                <span key={t} className="pill" style={{ fontSize: '0.63rem' }}>{t}</span>
              ))}
            </div>

            {/* Video indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: p.youtubeId ? '#ff0000' : 'var(--text-dim)',
                boxShadow: p.youtubeId ? '0 0 6px #ff0000' : 'none',
              }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: p.youtubeId ? 'var(--text-muted)' : 'var(--text-dim)' }}>
                {p.youtubeId ? 'Demo video available' : 'Demo coming soon'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="reveal" style={{ textAlign: 'center' }}>
        <Link href="/projects" className="btn-primary" style={{ fontSize: '0.82rem' }}>
          <span>View All {PROJECTS.length} Projects</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  )
}
