'use client'
import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ob = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => ob.observe(el))
    return () => ob.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={{ padding: '120px 40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="reveal" style={{ marginBottom: '64px' }}>
        <div className="sec-label" style={{ marginBottom: '12px' }}>01 // about</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
          Building things that <span style={{ color: 'var(--cyan)' }}>matter</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
        <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
          <p>
            I'm a developer with <strong style={{ color: 'var(--text)' }}>7 years of hands-on coding experience</strong>,
            3 of which have been in professional roles across NZ and Australia. My journey spans
            everything from legacy ASP.NET MVC systems to modern React Native mobile apps and serverless cloud functions.
          </p>
          <p>
            I'm particularly drawn to the intersection of <span style={{ color: 'var(--cyan)' }}>cloud infrastructure, AI integrations,
            and clean full-stack architecture</span>. I hold two AWS certifications and have hands-on Azure experience
            through real production deployments.
          </p>
          <p>
            I thrive in environments where I can own a problem end-to-end — from database schema to UX polish.
            Equally comfortable in a team sprint or going deep solo on a complex feature.
          </p>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px', flexWrap: 'wrap' }}>
            {[
              { icon: '📍', text: 'West Auckland, NZ' },
              { icon: '📞', text: '0224319560' },
              { icon: '✉️', text: 'tluicien@yahoo.co.nz' },
            ].map(item => (
              <div key={item.text} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                color: 'var(--text-muted)', background: 'var(--surface)',
                border: '1px solid var(--border)', padding: '8px 14px',
              }}>
                <span>{item.icon}</span> {item.text}
              </div>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: '0.15s' }}>
          {/* What I focus on */}
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '24px' }}>
            Focus Areas
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {[
              { label: 'Cloud Architecture (AWS / Azure)', icon: '☁️' },
              { label: 'Full-Stack Web & API Development', icon: '🔧' },
              { label: 'Mobile App Development (React Native)', icon: '📱' },
              { label: 'CI/CD & DevOps Pipelines', icon: '⚙️' },
              { label: 'AI & Automation Integration', icon: '🤖' },
              { label: 'Database Design & SQL Optimization', icon: '🗄️' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '16px',
                padding: '16px 20px', background: 'var(--surface)',
                border: '1px solid var(--border)', borderLeft: '3px solid transparent',
                transition: 'all 0.25s ease', fontSize: '0.9rem', color: 'var(--text-muted)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.borderLeftColor = 'var(--cyan)'
                el.style.color = 'var(--text)'
                el.style.background = 'var(--surface2)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.borderLeftColor = 'transparent'
                el.style.color = 'var(--text-muted)'
                el.style.background = 'var(--surface)'
              }}>
                <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #about > div:nth-child(2) { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  )
}
