const tags = {
  pipejob: ['React 19', 'TypeScript', 'Node.js', 'Redis', 'Docker'],
  skin:    ['React', 'TensorFlow', 'FastAPI'],
  pdi:     ['Next.js', 'PostgreSQL', 'AWS'],
};

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontSize: 9,
      padding: '4px 8px',
      border: '1px solid #3c4a42',
      color: '#6B7A72',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      fontFamily: 'DM Mono, monospace',
      fontWeight: 500,
    }}>
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ background: '#080B09', padding: '128px 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div className="flex items-center" style={{ gap: 16, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: '#10B981' }} />
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#10B981' }}>Work</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between" style={{ gap: 16 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '-0.02em', margin: 0 }}>
              Selected Projects
            </h2>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#6B7A72', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              3 projects — 2021 to present
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Featured — PipeJob */}
          <div className="featured-card" style={{ padding: '48px' }}>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]" style={{ gap: 48 }}>
              {/* Left */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="flex items-center" style={{ gap: 12, marginBottom: 24 }}>
                  <span style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981', padding: '4px 8px', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700, letterSpacing: '0.1em' }}>01</span>
                  <span style={{ color: '#6B7A72', fontSize: 10, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Featured Project</span>
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  PipeJob
                </h3>
                <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 14, letterSpacing: '0.05em', marginBottom: 32 }}>
                  AI-Powered Career Automation Agent
                </p>
                <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.05)', marginBottom: 32 }} />
                <p style={{ color: '#9AADA3', fontSize: 14, lineHeight: 1.7, marginBottom: 32, maxWidth: 560, fontFamily: 'DM Mono, monospace' }}>
                  A distributed task processing engine built for high-throughput data pipelines. PipeJob automates career workflows by intelligently matching opportunities with candidate profiles using advanced NLP clusters.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    '45% reduction in job orchestration latency',
                    'Real-time monitoring with automated failover clusters',
                    'Microservices architecture using Node.js and Redis',
                    'Multi-threaded concurrent job execution engine',
                  ].map((item) => (
                    <li key={item} className="flex items-center" style={{ gap: 12, fontSize: 13, color: '#9AADA3', fontFamily: 'DM Mono, monospace' }}>
                      <span style={{ color: '#10B981', fontWeight: 700 }}>→</span> {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap" style={{ gap: 8, marginBottom: 40 }}>
                  {tags.pipejob.map((t) => <Tag key={t} label={t} />)}
                </div>
                <a href="#" className="flex items-center" style={{ gap: 8, color: '#10B981', fontSize: 12, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', textDecoration: 'none', transition: 'gap 0.3s' }}>
                  View Project <span className="material-symbols-outlined" style={{ fontSize: 16 }}>trending_flat</span>
                </a>
              </div>

              {/* Right — terminal mockup */}
              <div
                className="hidden lg:block"
                style={{ background: '#080B09', border: '1px solid rgba(255,255,255,0.05)', padding: 24, fontFamily: 'DM Mono, monospace', fontSize: 11, lineHeight: 1.6, position: 'relative', overflow: 'hidden' }}
              >
                <div className="flex" style={{ gap: 6, marginBottom: 24 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, opacity: 0.8 }}>
                  <div style={{ color: '#6B7A72' }}>$ pipejob scan --cluster-id 402</div>
                  <div style={{ color: '#10B981' }}>[INFO] Initializing NLP matching engine...</div>
                  <div style={{ color: '#e1e3df' }}>Connecting to Redis cluster at 127.0.0.1:6379...</div>
                  <div style={{ color: '#e1e3df' }}>Scanning 1,402 job profiles...</div>
                  <div style={{ color: '#10B981' }}>[MATCH] Found 88 high-probability alignments.</div>
                  <div style={{ color: '#e1e3df' }}>Orchestrating deployment to worker nodes...</div>
                  <div className="flex">
                    <span style={{ color: '#e1e3df' }}>Processing job_id: PJ-882-X</span>
                    <span className="cursor-blink" style={{ marginLeft: 4, width: 6, height: 16, background: '#10B981', display: 'inline-block' }} />
                  </div>
                </div>
                <div style={{ position: 'absolute', bottom: -40, right: -40, width: 160, height: 160, background: 'rgba(16,185,129,0.05)', filter: 'blur(60px)' }} />
              </div>
            </div>
          </div>

          {/* Row 2 — sub cards */}
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 20 }}>
            {/* Skin Cancer */}
            <div className="sub-card" style={{ padding: '40px' }}>
              <div className="gradient-bar" />
              <div className="flex items-center justify-between" style={{ marginBottom: 32 }}>
                <span style={{ color: '#10B981', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700 }}>02</span>
                <span style={{ color: '#6B7A72', fontSize: 9, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Medical Diagnostics</span>
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 4px' }}>
                Skin Cancer Detection
              </h3>
              <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
                Real-time ML Analysis Dashboard
              </p>
              <p style={{ color: '#9AADA3', fontSize: 13, lineHeight: 1.7, marginBottom: 32, fontFamily: 'DM Mono, monospace' }}>
                Deep learning integration with a React dashboard for dermatological screening. Digitizing early detection workflows.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['92% accuracy in preliminary screenings', 'TensorBoard integration for performance tracking', 'Low-latency FastAPI backend processing'].map((item) => (
                  <li key={item} className="flex items-center" style={{ gap: 8, fontSize: 12, color: '#9AADA3', fontFamily: 'DM Mono, monospace' }}>
                    <span style={{ color: '#10B981' }}>→</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap" style={{ gap: 8 }}>
                {tags.skin.map((t) => <Tag key={t} label={t} />)}
              </div>
            </div>

            {/* PDI */}
            <div className="sub-card" style={{ padding: '40px' }}>
              <div className="gradient-bar" />
              <div className="flex items-center justify-between" style={{ marginBottom: 32 }}>
                <span style={{ color: '#10B981', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700 }}>03</span>
                <span style={{ color: '#6B7A72', fontSize: 9, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Enterprise SaaS</span>
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 4px' }}>
                PDI Inspection System
              </h3>
              <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
                Industrial Workflow Digitalization
              </p>
              <p style={{ color: '#9AADA3', fontSize: 13, lineHeight: 1.7, marginBottom: 32, fontFamily: 'DM Mono, monospace' }}>
                High-scale inspection toolkit for manufacturing lines. Built to handle complex compliance reporting in automotive production.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['40% faster compliance reporting cycles', 'Offline-first sync using PWA architecture', 'Automated PDF generation & distribution'].map((item) => (
                  <li key={item} className="flex items-center" style={{ gap: 8, fontSize: 12, color: '#9AADA3', fontFamily: 'DM Mono, monospace' }}>
                    <span style={{ color: '#10B981' }}>→</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap" style={{ gap: 8 }}>
                  {tags.pdi.map((t) => <Tag key={t} label={t} />)}
                </div>
                <a href="#" style={{ color: '#10B981', fontSize: 10, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', textDecoration: 'none' }}>
                  View on GitHub →
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
