const stats = [
  { value: '3+ Years', label: 'Professional Experience' },
  { value: '7+',       label: 'Backend Microservices' },
  { value: '12+',      label: 'Prod Defects Resolved' },
  { value: null,       label: 'English / German', dual: ['C1 ENG', 'A2.2 DEU'] },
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
            From Full-Stack<br />To Data &amp; BI
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              "I'm a software engineer with 3+ years of professional experience across full-stack development and business intelligence. I've built and maintained backend microservices in Node.js and PostgreSQL, and shipped React interfaces for an enterprise ERP learning platform.",
              'On the data side, I model Power BI dashboards — dimensional models, DAX measures, and role-specific views used by managers, admins, and end users. I\'m now doing an M.Sc. in International Information Systems (Wirtschaftsinformatik) at FAU Erlangen-Nürnberg.',
              'I\'m moving deliberately toward the data and business side of tech. What I care about is correctness: clean models, measures that reconcile to the source, and interfaces that hold up in production.',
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
