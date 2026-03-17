'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const ob = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => ob.observe(el))
    return () => ob.disconnect()
  }, [])

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
  }

  const contacts = [
    { label: 'Email', value: 'tluicien@yahoo.co.nz', href: 'mailto:tluicien@yahoo.co.nz', icon: '✉' },
    { label: 'Phone', value: '0224319560', href: 'tel:0224319560', icon: '☎' },
    { label: 'GitHub', value: 'github.com/TroydonAnaboIic', href: 'https://github.com/TroydonAnaboIic', icon: '⌥' },
    { label: 'Portfolio', value: 'troydonportfolio.azurewebsites.net', href: 'https://troydonportfolio.azurewebsites.net', icon: '◈' },
  ]

  return (
    <section id="contact" ref={ref} style={{ padding: '120px 40px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
      <div className="reveal" style={{ marginBottom: '16px' }}>
        <div className="sec-label">05 // contact</div>
      </div>

      <div className="reveal" style={{ marginBottom: '24px' }}>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.02em',
        }}>
          Let's build something<br />
          <span style={{ color: 'var(--cyan)', textShadow: '0 0 40px rgba(0,212,255,0.2)' }}>great together</span>
        </h2>
      </div>

      <div className="reveal" style={{ marginBottom: '60px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto' }}>
          I'm actively looking for new opportunities in cloud, AI, and full-stack development.
          Whether you have a role, a project, or just want to connect — reach out.
        </p>
      </div>

      {/* Contact cards */}
      <div className="reveal" style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2px', marginBottom: '48px', textAlign: 'left',
      }}>
        {contacts.map((c, i) => (
          <div
            key={c.label}
            className="card"
            style={{ padding: '24px', cursor: 'pointer', transitionDelay: `${i * 0.08}s` }}
            onClick={() => copy(c.value, c.label)}
          >
            <div style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: '1rem',
              color: 'var(--cyan)', marginBottom: '12px',
            }}>{c.icon}</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: 'var(--text-dim)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '6px' }}>
              {c.label}
            </div>
            <a
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.85rem', color: 'var(--text)', textDecoration: 'none', wordBreak: 'break-all' }}
            >
              {c.value}
            </a>
            <div style={{ marginTop: '12px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: copied === c.label ? 'var(--green)' : 'var(--text-dim)' }}>
              {copied === c.label ? '✓ Copied!' : 'click to copy'}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="reveal" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="mailto:tluicien@yahoo.co.nz" className="btn-primary">
          <span>Send Email</span>
          <span>→</span>
        </a>
        <a href="https://github.com/TroydonAnaboIic" target="_blank" rel="noreferrer" className="btn-ghost">
          <span>View GitHub</span>
        </a>
      </div>
    </section>
  )
}
