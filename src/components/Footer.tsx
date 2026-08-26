import resumePdf from "../../data/cv.pdf";

const links = ["GITHUB", "LINKEDIN", "EMAIL", "RESUME"];
const urls = {
  GITHUB: "https://github.com/Ujwal-Shirpurkar",
  LINKEDIN: "https://www.linkedin.com/in/ujwal-shirpurkar",
  EMAIL: "mailto:ujjwalshirpurkar1@gmail.com",
  RESUME: resumePdf,
};

export default function Footer() {
  return (
    <footer id="contact" style={{ background: "#0D1210" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 48px" }}>
        {/* CTA */}
        <div style={{ marginBottom: 80 }}>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(2rem, 6vw, 4.5rem)",
              fontWeight: 800,
              textTransform: "uppercase",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: "#e1e3df",
              marginBottom: 48,
            }}
          >
            Let's work
            <br />
            together.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 48 }}>
            {/* Links */}
            <div className="flex" style={{ gap: 32 }}>
              {links.map((l) => (
                <a
                  key={l}
                  href={urls[l as keyof typeof urls]}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#9AADA3",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#10B981")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#9AADA3")
                  }
                >
                  {l}
                </a>
              ))}
            </div>

            {/* Name & tagline */}
            <div
              style={{
                textAlign: "right",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  color: "#F4F7F5",
                  marginBottom: 8,
                  fontSize: 18,
                }}
              >
                UJWAL SHIRPURKAR
              </span>
              <p
                style={{
                  color: "#9AADA3",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textAlign: "right",
                  maxWidth: 300,
                  fontFamily: "DM Mono, monospace",
                  lineHeight: 1.6,
                }}
              >
                Software engineer working across full-stack web and Power BI.
                Open to working-student roles in data, BI, and full-stack.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex justify-between items-center"
          style={{
            paddingTop: 48,
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <span
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#9AADA3",
            }}
          >
            UJWAL SHIRPURKAR © 2026
          </span>
          <span
            style={{
              fontSize: 10,
              color: "rgba(16,185,129,0.4)",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Based in Nürnberg
          </span>
        </div>
      </div>
    </footer>
  );
}
