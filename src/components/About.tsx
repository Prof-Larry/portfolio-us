const stats = [
  { value: '2+ Years', label: 'Production Experience' },
  { value: '5+',       label: 'Apps Shipped' },
  { value: '30%',      label: 'Downtime Reduction' },
  { value: null,       label: 'English / German', dual: ['C1 ENG', 'B1 DEU'] },
];

export default function About() {
  return (
    <section
      id="about"
      style={{ padding: '128px 48px', maxWidth: 1280, margin: '0 auto' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 96, alignItems: 'start' }}>
        {/* Left — text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <h2
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '1.875rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: '#e1e3df',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Architecting Scalable<br />Digital Infrastructure
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              'With a foundation built on rigorous engineering principles, I specialize in developing high-performance web applications using the JavaScript ecosystem. My approach is centered on architectural clarity and technical precision, ensuring every line of code serves a measurable purpose in the production environment.',
              "Currently pursuing my Master's at FAU Erlangen-Nürnberg, I bridge the gap between academic theory and industry implementation. I focus on optimizing distributed systems and creating seamless user experiences that don't compromise on underlying performance metrics.",
              '"Good enough" is the enemy of excellence. Whether it\'s refactoring a legacy codebase or designing a greenfield cloud architecture, I aim for structural integrity and future-proof scalability.',
            ].map((p, i) => (
              <p key={i} style={{ color: '#9AADA3', fontSize: 14, lineHeight: 1.8, margin: 0, fontFamily: 'DM Mono, monospace' }}>
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Right — stat cards */}
        <div className="grid grid-cols-2" style={{ gap: 20 }}>
          {stats.map((stat, i) => (
            <div key={i} className="neumorphic-card" style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', aspectRatio: '1' }}>
              <div className="accent-bar" />
              {stat.dual ? (
                <div>
                  {stat.dual.map((d) => (
                    <div key={d} style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 38, color: '#10B981', letterSpacing: '-1px', lineHeight: 1 }}>
                      {d}
                    </div>
                  ))}
                </div>
              ) : (
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 38, color: '#10B981', letterSpacing: '-1px', lineHeight: 1 }}>
                  {stat.value}
                </span>
              )}
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, textTransform: 'uppercase', color: '#6B7A72', lineHeight: 1.5, marginTop: 10 }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
