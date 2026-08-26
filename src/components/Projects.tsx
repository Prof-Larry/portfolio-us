import { useState } from "react";

const tags = {
  pbi:  ['Power BI', 'Power Query', 'DAX', 'Star Schema'],
  pdi:  ['React', 'Node.js', 'Express', 'MongoDB'],
  skin: ['Python', 'PyTorch', 'scikit-learn'],
};

const PBI_SRC =
  "https://app.powerbi.com/reportEmbed?reportId=141909c1-ed5d-4b1a-92f0-e50486fd102a&autoAuth=true&ctid=b2efcef3-8496-40b8-9de8-f135982f3461";

const pbiHighlights = [
  'Multi-fact model over shared Date, Geography, and Business Unit dimensions',
  'Six planning scenarios consolidated into a single fact table',
  'Explicit DAX measures with safe (DIVIDE-based) variance calculations',
  'Every headline figure reconciles to published quarterly results',
];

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
  // Click-to-load: the Power BI iframe only mounts once requested, so the
  // heavy report never blocks the rest of the page.
  const [embedLoaded, setEmbedLoaded] = useState(false);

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
              BI · Full-Stack · ML
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Featured — Power BI corporate performance dashboard */}
          <div id="powerbi" className="featured-card" style={{ padding: '48px' }}>
            {/* Intro */}
            <div className="flex items-center" style={{ gap: 12, marginBottom: 24 }}>
              <span style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981', padding: '4px 8px', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700, letterSpacing: '0.1em' }}>01</span>
              <span style={{ color: '#6B7A72', fontSize: 10, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Featured · Business Intelligence</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]" style={{ gap: 48, marginBottom: 40 }}>
              {/* Left — copy */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  Corporate Performance Analytics
                </h3>
                <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 14, letterSpacing: '0.05em', marginBottom: 32 }}>
                  Power BI Planning &amp; Performance Dashboard
                </p>
                <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.05)', marginBottom: 32 }} />
                <p style={{ color: '#9AADA3', fontSize: 14, lineHeight: 1.7, marginBottom: 32, maxWidth: 560, fontFamily: 'DM Mono, monospace' }}>
                  A group planning and performance dashboard built on publicly reported Siemens AG figures. Actuals, plans and forecasts sit at different levels of detail — quarterly euros versus annual percentage ranges that get revised mid-year — so the model keeps them in separate tables over shared dimensions. Every headline figure reconciles to the published quarterly results.
                </p>
                <div className="flex flex-wrap" style={{ gap: 8 }}>
                  {tags.pbi.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>

              {/* Right — model highlights */}
              <div>
                <span style={{ color: '#6B7A72', fontSize: 10, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.2em' }}>How it's built</span>
                <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {pbiHighlights.map((item) => (
                    <li key={item} className="flex" style={{ gap: 12, fontSize: 13, color: '#9AADA3', lineHeight: 1.6, fontFamily: 'DM Mono, monospace' }}>
                      <span style={{ color: '#10B981', fontWeight: 700 }}>→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Live embed — responsive 16:9, click to load */}
            <div className="pbi-embed">
              {embedLoaded ? (
                <iframe
                  title="Siemens AG Financial Performance"
                  src={PBI_SRC}
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <button
                  type="button"
                  className="pbi-poster"
                  onClick={() => setEmbedLoaded(true)}
                  aria-label="Load the live Siemens AG Power BI dashboard"
                >
                  <span className="pbi-play">
                    <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true">
                      <path d="M0 0l20 11L0 22z" />
                    </svg>
                  </span>
                  <span style={{ fontSize: 13, letterSpacing: '0.05em', color: '#e1e3df' }}>Load live dashboard</span>
                  <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#6B7A72' }}>
                    Interactive Power BI report — click to run
                  </span>
                </button>
              )}
            </div>

            {/* Caption — must stay on the page */}
            <p style={{ color: '#6B7A72', fontSize: 12, lineHeight: 1.6, margin: '18px 0 0', fontFamily: 'DM Mono, monospace' }}>
              Illustrative model built on publicly available Siemens data. Figures below segment level are synthetic. No internal Siemens data used.
            </p>

            {/* What I learned */}
            <p style={{ color: '#9AADA3', fontSize: 13, lineHeight: 1.7, margin: '20px 0 0', maxWidth: 780, fontFamily: 'DM Mono, monospace' }}>
              <span style={{ color: '#10B981', fontWeight: 700 }}>What I learned: </span>
              reconciling against the published figures caught two real bugs — a chart silently summing three fiscal years, and a variance calculation comparing against a quarter that hadn't happened yet.
            </p>
          </div>

          {/* Row 2 — sub cards */}
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 20 }}>
            {/* PDI Inspection */}
            <div className="sub-card" style={{ padding: '40px' }}>
              <div className="gradient-bar" />
              <div className="flex items-center justify-between" style={{ marginBottom: 32 }}>
                <span style={{ color: '#10B981', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700 }}>02</span>
                <span style={{ color: '#6B7A72', fontSize: 9, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Manufacturing / Quality</span>
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 4px' }}>
                PDI Inspection Platform
              </h3>
              <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
                Full-Stack Quality Inspection System
              </p>
              <p style={{ color: '#9AADA3', fontSize: 13, lineHeight: 1.7, marginBottom: 32, fontFamily: 'DM Mono, monospace' }}>
                A full-stack inventory and quality-inspection platform for manufacturing workflows, replacing spreadsheet-driven processes with centralised digital tracking.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['Handled 40+ SKUs across shop-floor and quality workflows', '10+ UX wireframes; responsive, role-aware interface', 'Improved data accuracy and traceability of inspection records'].map((item) => (
                  <li key={item} className="flex items-center" style={{ gap: 8, fontSize: 12, color: '#9AADA3', fontFamily: 'DM Mono, monospace' }}>
                    <span style={{ color: '#10B981' }}>→</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap" style={{ gap: 8 }}>
                {tags.pdi.map((t) => <Tag key={t} label={t} />)}
              </div>
            </div>

            {/* Skin Cancer Detection */}
            <div className="sub-card" style={{ padding: '40px' }}>
              <div className="gradient-bar" />
              <div className="flex items-center justify-between" style={{ marginBottom: 32 }}>
                <span style={{ color: '#10B981', fontSize: 10, fontFamily: 'DM Mono, monospace', fontWeight: 700 }}>03</span>
                <span style={{ color: '#6B7A72', fontSize: 9, fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Machine Learning</span>
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', margin: '0 0 4px' }}>
                Skin Cancer Detection
              </h3>
              <p style={{ color: '#10B981', fontFamily: 'DM Mono, monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
                Binary Image Classifier
              </p>
              <p style={{ color: '#9AADA3', fontSize: 13, lineHeight: 1.7, marginBottom: 32, fontFamily: 'DM Mono, monospace' }}>
                A ResNet-18 transfer-learning model for malignant versus benign skin-lesion classification, trained under significant class imbalance.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['ResNet-18 backbone via transfer learning', 'Data augmentation and class-weighted loss optimisation', 'Trained under significant class imbalance'].map((item) => (
                  <li key={item} className="flex items-center" style={{ gap: 8, fontSize: 12, color: '#9AADA3', fontFamily: 'DM Mono, monospace' }}>
                    <span style={{ color: '#10B981' }}>→</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap" style={{ gap: 8 }}>
                {tags.skin.map((t) => <Tag key={t} label={t} />)}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
