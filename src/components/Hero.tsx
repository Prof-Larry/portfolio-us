import SchematicSVG from "./SchematicSVG";

const pills = ["Nürnberg, Germany", "M.Sc @ FAU", "Working student · 15–20h/wk"];

export default function Hero() {
  return (
    <header
      className="relative h-screen w-full flex flex-col justify-center overflow-hidden"
      style={{
        paddingTop: 72,
        paddingBottom: 64,
        paddingLeft: 48,
        paddingRight: 48,
        background: "#080B09",
      }}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg-hero pointer-events-none" />

      {/* Glow blob */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "10%",
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Animated schematic */}
      <SchematicSVG />

      {/* Content */}
      <div
        className="relative flex flex-col items-start"
        style={{ zIndex: 10, marginTop: -80, maxWidth: "100%" }}
      >
        {/* Eyebrow */}
        <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-4" style={{ marginBottom: 32 }}>
            <div style={{ height: 1, width: 24, background: "#10B981" }} />
            <span
              style={{
                color: "#10B981",
                fontSize: 11,
                fontFamily: "DM Mono, monospace",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Software Engineer · Data &amp; BI
            </span>
          </div>
        </div>

        {/* Name */}
        <h1
          className="animate-fade-up"
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(44px, 7vw, 84px)",
            lineHeight: 0.95,
            letterSpacing: "-3px",
            fontWeight: 800,
            marginBottom: 32,
            textTransform: "uppercase",
            animationDelay: "0.35s",
          }}
        >
          <span style={{ color: "#ffffff" }}>UJWAL</span>
          <br />
          <span style={{ color: "#10B981" }}>SHIRPURKAR</span>
        </h1>

        {/* Tagline */}
        <div className="animate-fade-up" style={{ animationDelay: "0.5s" }}>
          <p
            className="flex items-end"
            style={{
              fontSize: "clamp(14px, 2vw, 18px)",
              fontFamily: "DM Mono, monospace",
              color: "#9AADA3",
              maxWidth: 560,
              marginBottom: 48,
              lineHeight: 1.6,
            }}
          >
            I build full-stack web apps and Power BI data models — an engineer
            moving toward analytics, reporting, and BI.
            {/* <span
              className="cursor-blink"
              style={{
                marginLeft: 4,
                display: "inline-block",
                width: 2,
                height: "1.1em",
                background: "#10B981",
              }}
            /> */}
          </p>
        </div>

        {/* Pills */}
        <div
          className="flex flex-wrap animate-fade-up"
          style={{
            gap: "16px 32px",
            marginBottom: 64,
            animationDelay: "0.65s",
          }}
        >
          {pills.map((pill) => (
            <div
              key={pill}
              className="flex items-center gap-2"
              style={{
                fontSize: 11,
                fontFamily: "DM Mono, monospace",
                color: "#6B7A72",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#10B981",
                  flexShrink: 0,
                }}
              />
              {pill}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div
          className="flex flex-wrap animate-fade-up"
          style={{ gap: 24, animationDelay: "0.8s" }}
        >
          <a href={`#${"PROJECTS".toLowerCase()}`}>
            <button
              style={{
                padding: "16px 40px",
                background: "#10B981",
                color: "#080B09",
                fontFamily: "DM Mono, monospace",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                border: "none",
                cursor: "pointer",
                transition: "filter 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.filter = "brightness(1.1)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.filter = "brightness(1)")
              }
            >
              View Projects
            </button>
          </a>
          <a href={`#${"CONTACT".toLowerCase()}`}>
            <button
              style={{
                padding: "16px 40px",
                background: "transparent",
                color: "#F4F7F5",
                fontFamily: "DM Mono, monospace",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                border: "1px solid rgba(255,255,255,0.06)",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(255,255,255,0.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              Get in Touch
            </button>
          </a>
        </div>
      </div>
    </header>
  );
}
