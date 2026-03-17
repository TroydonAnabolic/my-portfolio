'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { PROJECTS, CATEGORIES, type Project } from '@/data/projects'

// ─── YouTube Modal ─────────────────────────────────────────────────────────
function YouTubeModal({ videoId, title, onClose }: { videoId: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(8,12,16,0.95)', backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '900px' }}>
        {/* Modal header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '4px' }}>
              ▶ Project Demo
            </div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)' }}>{title}</h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.75rem', padding: '8px 16px', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            ESC ✕
          </button>
        </div>

        {/* YouTube iframe */}
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: '0 0 60px rgba(0,212,255,0.15)' }}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    </div>
  )
}

// ─── No Video Placeholder ──────────────────────────────────────────────────
function NoVideoPlaceholder({ color }: { color: string }) {
  return (
    <div style={{
      aspectRatio: '16/9', background: 'var(--surface2)',
      border: '1px solid var(--border)', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px',
    }}>
      <div style={{ fontSize: '2rem', opacity: 0.3 }}>▶</div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
        Demo coming soon
      </div>
      <div style={{ width: '40px', height: '1px', background: color, opacity: 0.4 }} />
    </div>
  )
}

// ─── YouTube Thumbnail ─────────────────────────────────────────────────────
function YoutubeThumbnail({ videoId, title, color, onClick }: { videoId: string; title: string; color: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', aspectRatio: '16/9', overflow: 'hidden',
        border: `1px solid ${hovered ? color : 'var(--border)'}`,
        transition: 'border-color 0.3s ease',
      }}
    >
      <img
        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
        alt={title}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: hovered ? 'brightness(0.7)' : 'brightness(0.5)', transition: 'filter 0.3s ease' }}
        onError={e => { (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` }}
      />
      {/* Play button overlay */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          width: hovered ? '68px' : '56px', height: hovered ? '68px' : '56px',
          borderRadius: '50%', background: hovered ? color : 'rgba(255,255,255,0.15)',
          border: `2px solid ${hovered ? color : 'rgba(255,255,255,0.4)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s ease', boxShadow: hovered ? `0 0 30px ${color}66` : 'none',
        }}>
          <span style={{ color: hovered ? 'var(--bg)' : 'white', fontSize: '1.2rem', marginLeft: '4px' }}>▶</span>
        </div>
      </div>
      {/* YouTube badge */}
      <div style={{
        position: 'absolute', bottom: '10px', right: '10px',
        background: '#ff0000', padding: '3px 8px',
        fontFamily: 'JetBrains Mono, monospace', fontSize: '0.58rem', color: 'white', letterSpacing: '0.05em',
      }}>
        YouTube
      </div>
    </div>
  )
}

// ─── Project Card ──────────────────────────────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ob = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    )
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const categoryColors: Record<string, string> = {
    web: '#00d4ff', mobile: '#39d353', cloud: '#ff8c42', api: '#a78bfa', automation: '#f59e0b',
  }
  const catColor = categoryColors[project.category] || project.color

  return (
    <>
      {modalOpen && project.youtubeId && (
        <YouTubeModal videoId={project.youtubeId} title={project.title} onClose={() => setModalOpen(false)} />
      )}

      <div
        ref={ref}
        className="reveal card"
        style={{
          transitionDelay: `${(index % 3) * 0.1}s`,
          display: 'flex', flexDirection: 'column',
          borderTop: `3px solid ${project.color}`,
        }}
      >
        {/* Video / Thumbnail */}
        <div>
          {project.youtubeId
            ? <YoutubeThumbnail videoId={project.youtubeId} title={project.title} color={project.color} onClick={() => setModalOpen(true)} />
            : <NoVideoPlaceholder color={project.color} />
          }
        </div>

        {/* Card body */}
        <div style={{ padding: '28px 28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Meta row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem',
              padding: '3px 10px', background: `${catColor}18`,
              border: `1px solid ${catColor}44`, color: catColor, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              {project.category}
            </span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: 'var(--text-dim)' }}>{project.year}</span>
              <span style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.58rem', padding: '2px 8px',
                background: project.status === 'in-progress' ? 'rgba(57,211,83,0.1)' : 'var(--surface2)',
                border: `1px solid ${project.status === 'in-progress' ? '#39d353' : 'var(--border)'}`,
                color: project.status === 'in-progress' ? '#39d353' : 'var(--text-dim)',
              }}>
                {project.status === 'in-progress' ? '● IN PROGRESS' : project.status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Title + tagline */}
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text)', marginBottom: '8px', lineHeight: 1.3 }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.8rem', color: project.color, marginBottom: '14px', fontStyle: 'italic' }}>
            {project.tagline}
          </p>

          {/* Summary */}
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '16px', flex: 1 }}>
            {project.summary}
          </p>

          {/* Expandable full description + highlights */}
          {expanded && (
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                {project.description}
              </p>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: project.color, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '10px' }}>
                Key Highlights
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    <span style={{ color: project.color, flexShrink: 0, marginTop: '2px' }}>▸</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
            {project.tags.map(tag => (
              <span key={tag} className="pill" style={{ fontSize: '0.65rem' }}>{tag}</span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', marginTop: 'auto' }}>
            {/* YouTube / video button */}
            {project.youtubeId ? (
              <button
                onClick={() => setModalOpen(true)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '9px 18px', background: '#ff0000',
                  border: '1px solid #ff0000', color: 'white',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
                  letterSpacing: '0.08em', transition: 'all 0.25s', flex: '1',
                  justifyContent: 'center',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#cc0000'; e.currentTarget.style.borderColor = '#cc0000' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#ff0000'; e.currentTarget.style.borderColor = '#ff0000' }}
              >
                <span>▶</span> <span>{project.youtubeLabel}</span>
              </button>
            ) : (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '9px 18px', background: 'var(--surface2)',
                border: '1px solid var(--border)', color: 'var(--text-dim)',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
                letterSpacing: '0.08em', flex: '1', justifyContent: 'center',
              }}>
                <span style={{ opacity: 0.4 }}>▶</span>
                <span>Demo Coming Soon</span>
              </div>
            )}

            {/* Expand toggle */}
            <button
              onClick={() => setExpanded(!expanded)}
              style={{
                padding: '9px 14px', background: 'transparent',
                border: `1px solid ${expanded ? project.color : 'var(--border)'}`,
                color: expanded ? project.color : 'var(--text-muted)',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
                transition: 'all 0.25s', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = project.color; e.currentTarget.style.color = project.color }}
              onMouseLeave={e => {
                if (!expanded) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }
              }}
            >
              {expanded ? '▲ Less' : '▼ More'}
            </button>

            {/* GitHub */}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer"
                style={{
                  padding: '9px 14px', background: 'transparent',
                  border: '1px solid var(--border)', color: 'var(--text-muted)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
                  textDecoration: 'none', transition: 'all 0.25s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
              >
                GH ↗
              </a>
            )}

            {/* Live */}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer"
                style={{
                  padding: '9px 14px', background: 'transparent',
                  border: '1px solid var(--border)', color: 'var(--text-muted)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem',
                  textDecoration: 'none', transition: 'all 0.25s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#39d353'; e.currentTarget.style.color = '#39d353' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
              >
                Live ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Main Projects Client Page ─────────────────────────────────────────────
export default function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = PROJECTS.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory
    const q = search.toLowerCase()
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q)) || p.summary.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  const counts: Record<string, number> = { all: PROJECTS.length }
  PROJECTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1 })

  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px' }}>
      {/* ── Hero Banner ── */}
      <div style={{ padding: '60px 40px 80px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
          ▶ Portfolio / Projects
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
              My <span style={{ color: 'var(--cyan)', textShadow: '0 0 40px rgba(0,212,255,0.25)' }}>Projects</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '520px', marginTop: '16px' }}>
              A collection of work across professional roles and personal builds — covering cloud infrastructure,
              full-stack web apps, mobile, and enterprise automation. Click any card to watch the demo video.
            </p>
          </div>
          <Link href="/" style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
            color: 'var(--text-muted)', textDecoration: 'none', letterSpacing: '0.08em',
            border: '1px solid var(--border)', padding: '10px 18px', transition: 'all 0.25s',
          }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)' }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            ← Back Home
          </Link>
        </div>
      </div>

      {/* ── Filters + Search ── */}
      <div style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '20px 40px', position: 'sticky', top: '64px', zIndex: 100, backdropFilter: 'blur(16px)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          {/* Category pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { value: 'all', label: 'All Projects' },
              { value: 'web', label: 'Web' },
              { value: 'mobile', label: 'Mobile' },
              { value: 'api', label: 'API / Backend' },
              { value: 'cloud', label: 'Cloud' },
              { value: 'automation', label: 'Automation' },
            ].map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                style={{
                  padding: '6px 14px', background: activeCategory === cat.value ? 'var(--cyan)' : 'var(--surface)',
                  border: `1px solid ${activeCategory === cat.value ? 'var(--cyan)' : 'var(--border)'}`,
                  color: activeCategory === cat.value ? 'var(--bg)' : 'var(--text-muted)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.06em',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                }}
              >
                {cat.label}
                {counts[cat.value] != null && (
                  <span style={{ marginLeft: '6px', opacity: 0.65, fontSize: '0.6rem' }}>({counts[cat.value]})</span>
                )}
              </button>
            ))}
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: '0.8rem' }}>⌕</span>
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                padding: '8px 16px 8px 32px', outline: 'none', width: '220px',
                transition: 'border-color 0.25s',
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--cyan)' }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
            />
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 40px 120px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' }}>
            No projects match your filter. <button onClick={() => { setActiveCategory('all'); setSearch('') }} style={{ background: 'none', border: 'none', color: 'var(--cyan)', fontFamily: 'inherit', fontSize: 'inherit', textDecoration: 'underline' }}>Reset</button>
          </div>
        ) : (
          <>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: '32px' }}>
              Showing {filtered.length} of {PROJECTS.length} projects
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '2px',
            }}>
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </>
        )}

        {/* Add your own projects CTA */}
        <div style={{
          marginTop: '80px', padding: '40px', background: 'var(--surface)',
          border: '1px dashed var(--border)', textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '12px' }}>
            ✦ Have a project in mind?
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
            I'm always open to interesting freelance work, collaboration, or full-time opportunities.
          </p>
          <Link href="/#contact" className="btn-primary">
            <span>Get In Touch</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
