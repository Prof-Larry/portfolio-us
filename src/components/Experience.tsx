const jobs = [
  {
    period: '2023 — Present',
    type: 'Contractor',
    company: 'Rapid Rescue',
    role: 'Full Stack Developer',
    bullets: [
      'Engineered a real-time tracking system for emergency response vehicles using WebSockets and Leaflet.js.',
      'Optimized database queries for spatial data, resulting in a 25% improvement in dashboard load times.',
      'Mentored junior developers on React best practices and clean architecture principles.',
    ],
  },
  {
    period: '2021 — 2023',
    type: 'Full-Time',
    company: 'Afour Technologies',
    role: 'Software Engineer',
    bullets: [
      'Developed scalable REST APIs for a multi-tenant SaaS platform using Express.js and MongoDB.',
      'Automated testing pipelines with Jest and CI/CD tools, increasing code coverage by 35%.',
      'Collaborated with UI/UX designers to implement high-fidelity design systems into production code.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '128px 48px', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>

        {/* Header */}
        <div>
          <span style={{ color: '#10B981', fontSize: 10, letterSpacing: '0.3em', fontWeight: 500, textTransform: 'uppercase', fontFamily: 'DM Mono, monospace' }}>
            Career Path
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#e1e3df', margin: '16px 0 0' }}>
            Professional Record
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          {jobs.map((job) => (
            <div key={job.company} className="grid grid-cols-1 md:grid-cols-[200px_1fr]" style={{ gap: 48 }}>
              {/* Date col */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#e1e3df', fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{job.period}</span>
                <span style={{ color: '#9AADA3', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'DM Mono, monospace' }}>{job.type}</span>
              </div>

              {/* Content col */}
              <div style={{ borderLeft: '1px solid #3c4a42', paddingLeft: 48, position: 'relative' }}>
                {/* Node */}
                <div style={{ position: 'absolute', left: -3, top: 12, width: 6, height: 6, background: '#10B981' }} />
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, textTransform: 'uppercase', color: '#e1e3df', margin: '0 0 8px' }}>
                  {job.company}
                </h3>
                <p style={{ color: '#10B981', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 24, fontFamily: 'DM Mono, monospace' }}>
                  {job.role}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {job.bullets.map((b) => (
                    <li key={b} className="flex" style={{ gap: 12, color: '#9AADA3', fontSize: 14, lineHeight: 1.7, maxWidth: 672, fontFamily: 'DM Mono, monospace' }}>
                      <span style={{ color: '#10B981', marginTop: 6, fontSize: 8, flexShrink: 0 }}>●</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
