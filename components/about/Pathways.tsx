"use client";
import { motion } from "framer-motion";
import { FlaskConical, Palette, Scale } from "lucide-react";

const departments = [
  {
    image: "/images/science-pathway.jpg",
    fallback: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=600&q=80",
    title: "Science Department",
    icon: <FlaskConical size={20} color="#C9A84C" strokeWidth={1.5} />,
    subjects: ["Physics", "Chemistry", "Biology", "Further Mathematics", "Computer Science", "Agricultural Science"],
  },
  {
    image: "/images/arts-pathway.jpg",
    fallback: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
    title: "Arts Department",
    icon: <Palette size={20} color="#C9A84C" strokeWidth={1.5} />,
    subjects: ["Literature in English", "Government", "History", "Christian Religious Studies", "Fine Arts", "Languages"],
  },
  {
    image: "/images/social-pathway.jpg",
    fallback: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    title: "Social Science Department",
    icon: <Scale size={20} color="#C9A84C" strokeWidth={1.5} />,
    subjects: ["Economics", "Commerce", "Accounting", "Geography", "Civic Education", "Business Studies"],
  },
];

export default function Pathways() {
  return (
    <section style={{
      background: "#FAFAF8",
      padding: "100px 0",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 56px)",
        boxSizing: "border-box",
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "14px",
          }}>
            <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
            <span style={{
              color: "#C9A84C",
              fontSize: "11px",
              letterSpacing: "0.2em",
              fontWeight: 700,
              fontFamily: "sans-serif",
            }}>SECONDARY SCHOOL PATHWAYS</span>
            <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
          </div>
          <h2 style={{
            color: "#1A1A2E",
            fontSize: "36px",
            fontWeight: 700,
            margin: 0,
            fontFamily: "Georgia, serif",
          }}>
            Choose Your Path. Shape Your Future.
          </h2>
        </motion.div>

        {/* Departments Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "24px",
        }}>
          {departments.map((dept, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                background: "white",
                border: "1px solid #E8E4DC",
                borderRadius: "0px", // Strict square edges (0px)
                overflow: "hidden",
              }}
            >
              {/* Portrait Department Image */}
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src={dept.image}
                  onError={(e) => {
                    e.currentTarget.src = dept.fallback;
                  }}
                  alt={dept.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              {/* Card Body */}
              <div style={{ padding: "24px" }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "18px",
                }}>
                  {dept.icon}
                  <h3 style={{
                    color: "#1A1A2E",
                    fontSize: "16px",
                    fontWeight: 700,
                    margin: 0,
                    fontFamily: "Georgia, serif",
                  }}>{dept.title}</h3>
                </div>

                {/* Bullet List with Custom Gold Circle Checkmarks */}
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}>
                  {dept.subjects.map((subject, j) => (
                    <div
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      {/* Exact Custom Gold Check Circle */}
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        border: "1.5px solid #C9A84C",
                        flexShrink: 0,
                      }}>
                        <span style={{ color: "#C9A84C", fontSize: "9px", fontWeight: "bold" }}>✓</span>
                      </div>
                      <span style={{
                        color: "#5A5A5A",
                        fontSize: "13px",
                        fontFamily: "sans-serif",
                      }}>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}