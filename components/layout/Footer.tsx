"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "#1A1A2E",
      padding: "64px 0 28px",
      borderTop: "1px solid rgba(201,168,76,0.15)",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 56px)",
        boxSizing: "border-box",
      }}>

        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr 1.5fr",
          gap: "40px",
          marginBottom: "48px",
        }}>

          {/* Brand */}
          <div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
            }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "#C9A84C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <span style={{
                  color: "#1A1A2E",
                  fontSize: "18px",
                  fontWeight: 700,
                  fontFamily: "Georgia, serif",
                }}>F</span>
              </div>
              <div>
                <p style={{
                  color: "white",
                  fontSize: "14px",
                  fontWeight: 700,
                  margin: 0,
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.06em",
                }}>FEBMOUS</p>
                <p style={{
                  color: "#C9A84C",
                  fontSize: "8px",
                  margin: 0,
                  letterSpacing: "0.18em",
                  fontFamily: "sans-serif",
                }}>INTERNATIONAL SCHOOL</p>
              </div>
            </div>
            <p style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "12px",
              lineHeight: 1.8,
              margin: "0 0 20px",
              fontFamily: "sans-serif",
              maxWidth: "240px",
            }}>
              Shaping future leaders with excellence, character and a global perspective since 2006.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              {["f", "𝕏", "in", "▶", "📸"].map((s, i) => (
                <div
                  key={i}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "11px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.2)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.4)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <p style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              margin: "0 0 18px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
            }}>ABOUT US</p>
            {[
              { label: "About Us", href: "/about" },
              { label: "Academics", href: "/academics" },
              { label: "Admissions", href: "/admissions" },
              { label: "Campus Life", href: "/campus-life" },
              { label: "Contact", href: "/contact" },
            ].map((l, i) => (
              <Link key={i} href={l.href} style={{ textDecoration: "none" }}>
                <p style={{
                  color: "rgba(255,255,255,0.45)",
                  fontSize: "12px",
                  margin: "0 0 10px",
                  fontFamily: "sans-serif",
                  cursor: "pointer",
                  transition: "color 0.3s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >{l.label}</p>
              </Link>
            ))}
          </div>

          {/* Resources */}
          <div>
            <p style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              margin: "0 0 18px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
            }}>RESOURCES</p>
            {["Parent Portal", "Student Portal", "Careers", "News & Events", "Library"].map((l, i) => (
              <p key={i} style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "12px",
                margin: "0 0 10px",
                fontFamily: "sans-serif",
                cursor: "pointer",
                transition: "color 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
              >{l}</p>
            ))}
          </div>

          {/* Admissions */}
          <div>
            <p style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              margin: "0 0 18px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
            }}>ADMISSIONS</p>
            {["Admission Process", "Tuition & Fees", "Scholarships", "FAQs", "Apply Now"].map((l, i) => (
              <p key={i} style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "12px",
                margin: "0 0 10px",
                fontFamily: "sans-serif",
                cursor: "pointer",
                transition: "color 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
              >{l}</p>
            ))}
          </div>

          {/* Contact + Newsletter */}
          <div>
            <p style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              margin: "0 0 18px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
            }}>CONTACT US</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              <p style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "12px",
                margin: 0,
                fontFamily: "sans-serif",
                lineHeight: 1.6,
                display: "flex",
                alignItems: "flex-start",
                gap: "8px",
              }}>
                <span>📍</span>
                <span>123 Education Way, Global City, GC 10001</span>
              </p>
              <p style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "12px",
                margin: 0,
                fontFamily: "sans-serif",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <span>📞</span>
                <span>+1 (555) 123-4567</span>
              </p>
              <p style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "12px",
                margin: 0,
                fontFamily: "sans-serif",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <span>✉</span>
                <span>info@febmous.edu</span>
              </p>
            </div>

            <p style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              margin: "0 0 8px",
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
            }}>STAY CONNECTED</p>
            <p style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "11px",
              margin: "0 0 12px",
              fontFamily: "sans-serif",
            }}>Subscribe to our newsletter for updates and insights.</p>
            <div style={{ display: "flex", gap: "0" }}>
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  flex: 1,
                  padding: "11px 14px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRight: "none",
                  borderRadius: "4px 0 0 4px",
                  color: "white",
                  fontSize: "11px",
                  fontFamily: "sans-serif",
                  outline: "none",
                  minWidth: 0,
                }}
              />
              <div style={{
                padding: "11px 16px",
                background: "#C9A84C",
                borderRadius: "0 4px 4px 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}>
                <span style={{
                  color: "#1A1A2E",
                  fontSize: "14px",
                  fontWeight: 700,
                }}>→</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <p style={{
            color: "rgba(255,255,255,0.25)",
            fontSize: "11px",
            margin: 0,
            fontFamily: "sans-serif",
          }}>© 2024 Febmous International School. All Rights Reserved.</p>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Use"].map((l, i) => (
              <p key={i} style={{
                color: "rgba(255,255,255,0.25)",
                fontSize: "11px",
                margin: 0,
                fontFamily: "sans-serif",
                cursor: "pointer",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
              >{l}</p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}