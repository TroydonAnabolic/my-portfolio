'use client'
import { useEffect, useRef, useState } from 'react'

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    color: '#00d4ff',
    skills: [
      { name: 'C#', level: 90 },
      { name: 'TypeScript / JavaScript', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'SQL / T-SQL', level: 85 },
      { name: 'HTML / CSS', level: 88 },
    ],
  },
  {
    category: 'Frameworks & Tools',
    icon: '⚙',
    color: '#39d353',
    skills: [
      { name: '.NET Core / ASP.NET MVC', level: 88 },
      { name: 'React / React Native', level: 82 },
      { name: 'EF Core', level: 80 },
      { name: 'Flask', level: 72 },
      { name: 'PowerApps / Power Automate', level: 78 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁',
    color: '#ff8c42',
    skills: [
      { name: 'AWS (Certified)', level: 85 },
      { name: 'Azure / Azure Functions', level: 80 },
      { name: 'CI/CD Pipelines', level: 78 },
      { name: 'Git', level: 92 },
      { name: 'Docker', level: 65 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄',
    color: '#a78bfa',
    skills: [
      { name: 'SQL Server', level: 88 },
      { name: 'Microsoft Dataverse', level: 78 },
      { name: 'PostgreSQL', level: 70 },
    ],
  },
]

function SkillBar({ name, level, color, animate }: { name: string; level: number; color: string; animate: boolean }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
        <span style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.88rem', color: 'var(--text-muted)' }}>{name}</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color }}>
          {animate ? `${level}%` : '0%'}
        </span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill ${animate ? 'active' : ''}`}
          style={{ '--pct': `${level}%`, background: `linear-gradient(90deg, ${color}, ${color}88)` } as React.CSSProperties}
        />
      </div>
    </div>
  )
}

const softSkills = [
  'Analytical Thinking', 'Communication', 'Time Management',
  'Team Collaboration', 'Problem Solving', 'Self-Directed Learning',
  'Agile / Scrum', 'Code Review', 'Documentation',
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const ob = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            setAnimate(true)
          }
        })
      },
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => ob.observe(el))
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ padding: '120px 40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="reveal" style={{ marginBottom: '72px' }}>
        <div className="sec-label" style={{ marginBottom: '12px' }}>03 // skills</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1 }}>
          Technical <span style={{ color: 'var(--cyan)' }}>Arsenal</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', marginBottom: '2px' }}>
        {skillGroups.map((group, i) => (
          <div
            key={group.category}
            className="reveal card"
            style={{ padding: '32px', transitionDelay: `${i * 0.1}s` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1rem', color: group.color }}>{group.icon}</span>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>
                {group.category}
              </span>
            </div>
            {group.skills.map(skill => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} color={group.color} animate={animate} />
            ))}
          </div>
        ))}
      </div>

      {/* Soft skills */}
      <div className="reveal" style={{ marginTop: '48px' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '20px' }}>
          Soft Skills
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {softSkills.map(s => (
            <span key={s} className="pill" style={{ padding: '8px 16px', fontSize: '0.78rem' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
