"use client";
import { motion } from "framer-motion";
import { Eye, Target, Users, GraduationCap, Calendar, BookOpen } from "lucide-react";

export default function AboutHero() {
  return (
    <section style={{ background: "#FAFAF8", position: "relative", paddingBottom: "45px" }}>
      {/* Hero Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr", // Adjusted slightly to give the text column more horizontal space
        minHeight: "560px",
      }}>
        {/* Left Column: Image with exact corner curves */}
        <div style={{
          position: "relative",
          overflow: "hidden",
          borderTopRightRadius: "40px",
          borderBottomRightRadius: "40px",
        }}>
          <img
            src="/images/hero.jpg"
            onError={(e) => { e.currentTarget.src = "https://tinkabellaschool.edu.gh/wp-content/uploads/2025/09/Tg-71-741x1024.jpg"; }}
            alt="Febmous Students"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </div>

        {/* Right Column: Hero Content with precise typography */}
        <div style={{
          padding: "80px 64px 80px 80px", // Refined lateral padding to balance layout
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p style={{
              color: "#C9A84C",
              fontSize: "11px",
              letterSpacing: "0.22em",
              fontWeight: 800,
              margin: "0 0 16px",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}>✦ ABOUT FEBMOUS INTERNATIONAL SCHOOL</p>

            {/* Title forced to fit on one line exactly like the reference */}
            <h1 style={{
              color: "#1A1A2E",
              fontSize: "40px", // Optimized size to prevent wrapping
              fontWeight: 700,
              lineHeight: 1.2,
              margin: "0 0 4px",
              fontFamily: "Georgia, serif",
              whiteSpace: "nowrap", // Guarantees the line stays unbroken
            }}>
              Building Strong Foundations
            </h1>
            <h1 style={{
              color: "#C9A84C",
              fontSize: "40px",
              fontWeight: 700,
              lineHeight: 1.2,
              margin: "0 0 24px",
              fontFamily: "Georgia, serif",
              fontStyle: "italic", // Renders exact Georgia serif italic letters
            }}>
              for Lifelong Success
            </h1>

            {/* Paragraph with container max-width to match the text wrapping of reference */}
            <div style={{ maxWidth: "550px" }}>
              <p style={{
                color: "#5A5A5A",
                fontSize: "13.5px",
                lineHeight: 1.85,
                margin: "0 0 16px",
                fontFamily: "sans-serif",
              }}>
                From the first steps in Nursery School to excellence in Secondary Education, Febmous International School provides a nurturing environment where every child is empowered to learn, grow, and thrive.
              </p>

              <p style={{
                color: "#5A5A5A",
                fontSize: "13.5px",
                lineHeight: 1.85,
                margin: "0 0 28px",
                fontFamily: "sans-serif",
              }}>
                We are committed to academic excellence, character development, and preparing our students to become confident, responsible, and successful global citizens.
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              maxWidth: "550px",
            }}>
              <div style={{
                border: "1px solid #E8E4DC",
                borderRadius: "12px",
                padding: "20px",
                background: "white",
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "10px",
                }}>
                  <Eye size={18} color="#C9A84C" />
                  <span style={{
                    color: "#C9A84C",
                    fontSize: "13px",
                    fontWeight: 700,
                    fontFamily: "sans-serif",
                  }}>Our Vision</span>
                </div>
                <p style={{
                  color: "#5A5A5A",
                  fontSize: "12px",
                  lineHeight: 1.6,
                  margin: 0,
                  fontFamily: "sans-serif",
                }}>
                  To raise confident, disciplined and compassionate learners who will positively impact their world.
                </p>
              </div>

              <div style={{
                border: "1px solid #E8E4DC",
                borderRadius: "12px",
                padding: "20px",
                background: "white",
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "10px",
                }}>
                  <Target size={18} color="#C9A84C" />
                  <span style={{
                    color: "#C9A84C",
                    fontSize: "13px",
                    fontWeight: 700,
                    fontFamily: "sans-serif",
                  }}>Our Mission</span>
                </div>
                <p style={{
                  color: "#5A5A5A",
                  fontSize: "12px",
                  lineHeight: 1.6,
                  margin: 0,
                  fontFamily: "sans-serif",
                }}>
                  To deliver quality education that develops the whole child—mind, body and character.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Overlap Stats Bar */}
      <div style={{
        position: "relative",
        zIndex: 10,
        maxWidth: "1140px",
        margin: "-45px auto 0",
        padding: "0 24px",
        boxSizing: "border-box",
      }}>
        <div style={{
          background: "#1A1A2E",
          borderRadius: "16px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          overflow: "hidden",
        }}>
          {[
            { icon: <Users size={22} color="#C9A84C" strokeWidth={1.5} />, number: "5,000+", label: "STUDENTS", sub: "Nurtured and Growing" },
            { icon: <GraduationCap size={22} color="#C9A84C" strokeWidth={1.5} />, number: "98%", label: "ACADEMIC SUCCESS RATE", sub: "Consistent Excellence" },
            { icon: <Calendar size={22} color="#C9A84C" strokeWidth={1.5} />, number: "20+", label: "YEARS OF EXCELLENCE", sub: "Since 2006" },
            { icon: <BookOpen size={22} color="#C9A84C" strokeWidth={1.5} />, number: "50+", label: "DEDICATED TEACHERS", sub: "Passionate & Qualified" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "28px 24px",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <div>{stat.icon}</div>
              <div>
                <p style={{
                  color: "white",
                  fontSize: "24px",
                  fontWeight: 700,
                  margin: 0,
                  fontFamily: "Georgia, serif",
                  lineHeight: 1,
                }}>{stat.number}</p>
                <p style={{
                  color: "#C9A84C",
                  fontSize: "8px",
                  margin: "3px 0 2px",
                  letterSpacing: "0.12em",
                  fontWeight: 600,
                  fontFamily: "sans-serif",
                }}>{stat.label}</p>
                <p style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "10px",
                  margin: 0,
                  fontFamily: "sans-serif",
                }}>{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}