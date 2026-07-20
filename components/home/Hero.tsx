"use client";
import { motion } from "framer-motion";
import { Users, GraduationCap, Building2, BookOpen, Play, Trophy } from "lucide-react";
import Link from "next/link";

const stats = [
  { icon: Users, number: "5,000+", label: "STUDENTS", sub: "From 30+ Countries" },
  { icon: GraduationCap, number: "98%", label: "PASS RATE", sub: "Academic Excellence" },
  { icon: Building2, number: "20+", label: "YEARS", sub: "Of Educational Legacy" },
  { icon: BookOpen, number: "50+", label: "PROGRAMS", sub: "Wide Range of Courses" },
];

export default function Hero() {
  return (
    <div style={{ background: "#08102A" }}>
      <section style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "640px",
        background: "#08102A",
      }}>

        {/* School Building Image */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1800&q=95')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
          opacity: 0.88,
        }} />

        {/* Left gradient overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(105deg, #08102A 0%, #08102A 22%, rgba(8,16,42,0.93) 40%, rgba(8,16,42,0.6) 60%, rgba(8,16,42,0.15) 85%, transparent 100%)",
        }} />

        {/* Bottom fade into stats */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "160px",
          background: "linear-gradient(to top, #08102A, transparent)",
        }} />

        {/* Subtle grid */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }} />

        {/* Decorative circle */}
        <div style={{
          position: "absolute",
          right: "10%",
          top: "6%",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.15)",
          pointerEvents: "none",
        }} />

        {/* Main Content */}
        <div style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "80px clamp(24px, 5vw, 56px) 40px",
          boxSizing: "border-box",
        }}>

          <div style={{ maxWidth: "520px" }}>

            {/* Established */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "28px",
              }}
            >
              <div style={{ width: "36px", height: "1px", background: "#C9A84C" }} />
              <span style={{
                color: "#C9A84C",
                fontSize: "11px",
                letterSpacing: "0.26em",
                fontWeight: 600,
                fontFamily: "sans-serif",
              }}>ESTABLISHED 2006</span>
              <div style={{ width: "36px", height: "1px", background: "#C9A84C" }} />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              style={{
                color: "white",
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 700,
                lineHeight: 1.12,
                margin: "0 0 20px",
                fontFamily: "Georgia, serif",
                letterSpacing: "-0.01em",
              }}
            >
              Shaping Future<br />
              Leaders for a<br />
              <span style={{ color: "#C9A84C" }}>Global Tomorrow.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              style={{
                color: "rgba(255,255,255,0.62)",
                fontSize: "15px",
                lineHeight: 1.8,
                margin: "0 0 34px",
                maxWidth: "400px",
                fontFamily: "sans-serif",
              }}
            >
              A world class institution dedicated to excellence, character, and the holistic development of every student in our care.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
              }}
            >
              <Link href="/admissions" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(201,168,76,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: "14px 28px",
                    background: "#C9A84C",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  <span style={{
                    color: "#1A1A2E",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.07em",
                    fontFamily: "sans-serif",
                  }}>APPLY NOW →</span>
                </motion.div>
              </Link>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "14px 28px",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Play size={8} color="white" fill="white" />
                </div>
                <span style={{
                  color: "white",
                  fontSize: "12px",
                  letterSpacing: "0.07em",
                  fontFamily: "sans-serif",
                  fontWeight: 500,
                }}>EXPLORE FEBMOS</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Floating Card 1 — Discover */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ y: -4 }}
            style={{
              position: "absolute",
              top: "80px",
              right: "clamp(20px, 4vw, 48px)",
              background: "rgba(255,255,255,0.97)",
              borderRadius: "12px",
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              width: "260px",
              zIndex: 4,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "#1A1A2E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: "20px" }}>🎓</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                color: "#1A1A2E",
                fontSize: "12px",
                fontWeight: 700,
                margin: "0 0 2px",
                fontFamily: "sans-serif",
                whiteSpace: "nowrap",
              }}>Discover Febmous</p>
              <p style={{
                color: "#8B7355",
                fontSize: "10px",
                margin: 0,
                fontFamily: "sans-serif",
                whiteSpace: "nowrap",
              }}>Watch our story</p>
            </div>
            <div style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "#C9A84C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <Play size={10} color="#1A1A2E" fill="#1A1A2E" />
            </div>
          </motion.div>

          {/* Floating Card 2 — Ranked */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            whileHover={{ y: -4 }}
            style={{
              position: "absolute",
              bottom: "120px",
              right: "clamp(20px, 4vw, 48px)",
              background: "rgba(10,18,50,0.96)",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: "12px",
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              width: "240px",
              zIndex: 4,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              background: "rgba(201,168,76,0.15)",
              border: "1px solid rgba(201,168,76,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <Trophy size={18} color="#C9A84C" />
            </div>
            <div>
              <p style={{
                color: "white",
                fontSize: "12px",
                fontWeight: 700,
                margin: "0 0 2px",
                fontFamily: "sans-serif",
                whiteSpace: "nowrap",
              }}>Ranked Among Top</p>
              <p style={{
                color: "#C9A84C",
                fontSize: "11px",
                fontWeight: 600,
                margin: "0 0 2px",
                fontFamily: "sans-serif",
                whiteSpace: "nowrap",
              }}>International Schools</p>
              <p style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "9px",
                margin: 0,
                fontFamily: "sans-serif",
              }}>For Academic Excellence</p>
            </div>
          </motion.div>

        </div>

        {/* Stats Bar */}
        <div style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 56px) 32px",
          boxSizing: "border-box",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              background: "rgba(8,16,50,0.95)",
              border: "1px solid rgba(201,168,76,0.1)",
              borderRadius: "12px",
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            }}
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "22px 20px",
                    borderRight: i < stats.length - 1
                      ? "1px solid rgba(255,255,255,0.06)"
                      : "none",
                  }}
                >
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={18} color="#C9A84C" />
                  </div>
                  <div>
                    <p style={{
                      color: "white",
                      fontSize: "22px",
                      fontWeight: 700,
                      margin: 0,
                      fontFamily: "Georgia, serif",
                      lineHeight: 1,
                    }}>{stat.number}</p>
                    <p style={{
                      color: "#C9A84C",
                      fontSize: "9px",
                      margin: "3px 0 2px",
                      letterSpacing: "0.12em",
                      fontWeight: 600,
                      fontFamily: "sans-serif",
                    }}>{stat.label}</p>
                    <p style={{
                      color: "rgba(255,255,255,0.32)",
                      fontSize: "10px",
                      margin: 0,
                      fontFamily: "sans-serif",
                    }}>{stat.sub}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

      </section>
    </div>
  );
}