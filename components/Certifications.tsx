'use client'
import { useEffect, useRef } from 'react'

const certs = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Oct 2024',
    icon: '☁️',
    color: '#ff8c42',
    badge: 'CLF-C02',
  },
  {
    title: 'AWS Certified SysOps Administrator',
    issuer: 'Amazon Web Services',
    date: 'Oct 2020',
    icon: '⚙️',
    color: '#ff8c42',
    badge: 'SOA-C02',
  },
]

const education = [
  {
    title: 'Diploma in Web Development and Design',
    institution: 'New Zealand',
    date: 'November 2025',
    icon: '🎓',
    color: '#00d4ff',
  },
  {
    title: 'Certificate in Digital Media Technologies (Programming)',
    institution: 'New Zealand',
    date: '2018 – 2019',
    icon: '💻',
    color: '#39d353',
  },
  {
    title: 'Certificate in Computing & Mathematical Science',
    institution: 'New Zealand',
    date: '2014 – 2015',
    icon: '📐',
    color: '#a78bfa',
  },
]

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ob = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => ob.observe(el))
    return () => ob.disconnect()
  }, [])

  return (
    <section id="certs" ref={ref} style={{ padding: '120px 40px', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '72px' }}>
          <div className="sec-label" style={{ marginBottom: '12px' }}>04 // credentials</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
            Certifications &amp; <span style={{ color: 'var(--cyan)' }}>Education</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
          {/* Certs */}
          <div className="reveal">
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--orange)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>■</span> AWS Certifications
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {certs.map((cert, i) => (
                <div key={i} className="card" style={{ padding: '28px 28px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  {/* AWS badge */}
                  <div style={{
                    width: '56px', height: '56px', flexShrink: 0,
                    background: 'rgba(255,140,66,0.1)', border: '1px solid rgba(255,140,66,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem',
                  }}>
                    {cert.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '4px' }}>
                      {cert.title}
                    </div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      {cert.issuer}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{
                        fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem',
                        padding: '2px 8px', background: 'rgba(255,140,66,0.1)',
                        border: '1px solid rgba(255,140,66,0.3)', color: '#ff8c42',
                      }}>
                        {cert.badge}
                      </span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-dim)' }}>
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>■</span> Education
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {education.map((edu, i) => (
                <div key={i} className="card" style={{ padding: '24px 28px', display: 'flex', gap: '16px', alignItems: 'flex-start', borderLeft: `3px solid ${edu.color}` }}>
                  <span style={{ fontSize: '1.3rem', marginTop: '2px' }}>{edu.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', marginBottom: '4px' }}>
                      {edu.title}
                    </div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-dim)' }}>
                      {edu.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #certs > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
