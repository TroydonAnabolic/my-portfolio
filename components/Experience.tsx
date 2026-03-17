'use client'
import { useEffect, useRef } from 'react'

const jobs = [
  {
    company: 'NeuralTech Ltd',
    role: 'Mobile and Web Application Developer',
    period: 'May 2025 – Oct 2025',
    type: 'Contract',
    current: true,
    color: '#00d4ff',
    bullets: [
      'Developed Mobile Apps in React Native for cross-platform deployment',
      'Built and consumed REST API Endpoints using ReactJS',
      'Developed Flask Web applications for internal tooling',
    ],
    stack: ['React Native', 'ReactJS', 'Flask', 'Python'],
  },
  {
    company: 'Skills Org',
    role: 'Application Developer',
    period: 'May 2023 – June 2024',
    type: 'Full-Time',
    current: false,
    color: '#39d353',
    bullets: [
      'Developed Dynamics 365 applications and C# plugins using Microsoft Dataverse',
      'Designed PowerApps with dynamic JavaScript-driven UI components',
      'Migrated legacy PowerApps flows to Power Automate for improved reliability',
      'Led a major application rewrite and resolved urgent user issues proactively',
    ],
    stack: ['C#', 'Dynamics 365', 'PowerApps', 'Power Automate', 'JavaScript', 'Dataverse'],
  },
  {
    company: 'Brilliance Financial Tech',
    role: 'Junior Software Engineer',
    period: 'Nov 2022 – Feb 2023',
    type: 'Full-Time',
    current: false,
    color: '#ff8c42',
    bullets: [
      'Built and tested features using .NET 6, EF Core, and SQL Server',
      'Collaborated with cross-functional teams: QA, Project Managers, Developers',
      'Rewrote legacy unit tests efficiently based on reference implementations',
    ],
    stack: ['.NET 6', 'EF Core', 'SQL Server', 'C#'],
  },
  {
    company: 'CTARS',
    role: 'Software Developer',
    period: 'Feb 2021 – Nov 2022',
    type: 'Full-Time',
    current: false,
    color: '#a78bfa',
    bullets: [
      'Delivered Level 2 support and created SQL reports for system analysis',
      'Developed and maintained features using C# and TypeScript in ASP.NET MVC',
      'Built a Web API with a full CI/CD pipeline',
      'Resolved critical issues involving client price lists under tight deadlines',
    ],
    stack: ['C#', 'TypeScript', 'ASP.NET MVC', 'SQL', 'CI/CD'],
  },
]

export default function Experience() {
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
    <section id="experience" ref={ref} style={{ padding: '120px 40px', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '72px' }}>
          <div className="sec-label" style={{ marginBottom: '12px' }}>02 // experience</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
            Work <span style={{ color: 'var(--cyan)' }}>History</span>
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical timeline line */}
          <div style={{
            position: 'absolute', left: '0', top: 0, bottom: 0,
            width: '1px', background: 'var(--border)',
          }} className="hide-mobile" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {jobs.map((job, i) => (
              <div
                key={i}
                className="reveal"
                style={{ transitionDelay: `${i * 0.1}s`, paddingLeft: '48px', position: 'relative', paddingBottom: '4px' }}
              >
                {/* Timeline dot */}
                <div
                  className={job.current ? 'dot-active' : ''}
                  style={{
                    position: 'absolute', left: '-8px', top: '28px',
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: job.current ? job.color : 'var(--surface2)',
                    border: `2px solid ${job.color}`,
                    zIndex: 1,
                  }}
                  title={job.current ? 'Most recent' : ''}
                />

                <div className="card" style={{ padding: '32px 36px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)' }}>
                          {job.company}
                        </h3>
                        <span style={{
                          fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem',
                          padding: '2px 8px', background: job.current ? 'rgba(0,212,255,0.1)' : 'var(--surface2)',
                          border: `1px solid ${job.current ? job.color : 'var(--border)'}`,
                          color: job.current ? job.color : 'var(--text-muted)', letterSpacing: '0.1em',
                        }}>
                          {job.current ? '● RECENT' : job.type}
                        </span>
                      </div>
                      <div style={{ fontFamily: 'Lato, sans-serif', color: job.color, fontSize: '0.95rem' }}>
                        {job.role}
                      </div>
                    </div>
                    <div style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                      color: 'var(--text-muted)', background: 'var(--surface2)',
                      border: '1px solid var(--border)', padding: '6px 12px', whiteSpace: 'nowrap',
                    }}>
                      {job.period}
                    </div>
                  </div>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', paddingLeft: 0, listStyle: 'none' }}>
                    {job.bullets.map((b, j) => (
                      <li key={j} style={{ display: 'flex', gap: '12px', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        <span style={{ color: job.color, marginTop: '2px', flexShrink: 0 }}>▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {job.stack.map(s => (
                      <span key={s} className="pill">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience > div > div:nth-child(2) > div > div { padding-left: 0 !important; }
          #experience > div > div:nth-child(2) > div > div > div:first-child { display: none; }
        }
      `}</style>
    </section>
  )
}
