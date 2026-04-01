export default function TopNav() {
  return (
    <nav
      className="fixed top-0 w-full z-50 h-[60px] flex justify-between items-center px-6 md:px-12 border-b border-white/[0.06]"
      style={{ background: 'rgba(8,11,9,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center gap-2">
        <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 800, color: '#F4F7F5' }}>
          U.S<span style={{ color: '#10B981' }}>.</span>
        </span>
      </div>

      <div className="hidden md:flex gap-12">
        {['ABOUT', 'PROJECTS', 'EXPERIENCE', 'CONTACT'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, letterSpacing: '0.1em', fontWeight: 500, color: '#6B7A72', textDecoration: 'none', textTransform: 'uppercase', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#10B981')}
            onMouseLeave={e => (e.currentTarget.style.color = '#6B7A72')}
          >
            {link}
          </a>
        ))}
      </div>

      <div style={{ color: '#10B981' }}>
        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>terminal</span>
      </div>
    </nav>
  );
}
