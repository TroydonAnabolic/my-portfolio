export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg2)', borderTop: '1px solid var(--border)',
      padding: '32px 40px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ width: '6px', height: '6px', background: 'var(--cyan)', borderRadius: '50%', boxShadow: '0 0 6px var(--cyan)' }} />
        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>
          TL<span style={{ color: 'var(--cyan)' }}>.dev</span>
        </span>
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '0.1em' }}>
        © {new Date().getFullYear()} Troydon Luicien · West Auckland, NZ
      </div>
      <div style={{ display: 'flex', gap: '20px' }}>
        {[
          { label: 'GitHub', href: 'https://github.com/TroydonAnaboIic' },
          { label: 'Email', href: 'mailto:tluicien@yahoo.co.nz' },
        ].map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
            className="ul-link"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: 'var(--text-dim)', textDecoration: 'none', letterSpacing: '0.1em' }}>
            {l.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
