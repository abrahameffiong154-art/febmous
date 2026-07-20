"use client";
import { motion } from "framer-motion";
import { Smile, BookOpen, GraduationCap } from "lucide-react";

const stages = [
  {
    icon: <Smile size={24} color="#C9A84C" strokeWidth={1.5} />,
    title: "Nursery School",
    subtitle: "Early Years Foundation",
    description: "Our Nursery School provides a warm and stimulating environment where children develop confidence, creativity, communication skills, and a love for learning through guided play and exploration.",
    image: "/images/nursery-journey.jpg",
    fallback: "https://tinkabellaschool.edu.gh/wp-content/uploads/2025/09/Tg-161-1024x683.jpg"
  },
  {
    icon: <BookOpen size={24} color="#C9A84C" strokeWidth={1.5} />,
    title: "Primary School",
    subtitle: "Building Academic Excellence",
    description: "Our Primary School equips learners with strong literacy, numeracy, technological, and critical thinking skills while fostering character, discipline, and leadership.",
    image: "/images/primary-journey.jpg",
    fallback: "https://tinkabellaschool.edu.gh/wp-content/uploads/2025/09/Tg-460-1024x683.jpg"
  },
  {
    icon: <GraduationCap size={24} color="#C9A84C" strokeWidth={1.5} />,
    title: "Secondary School",
    subtitle: "Preparing Future Leaders",
    description: "Our Secondary School prepares students for higher education and future careers through rigorous academics, innovation, leadership development, and specialized learning pathways.",
    image: "/images/secondary-journey.jpg",
    fallback: "https://tinkabellaschool.edu.gh/wp-content/uploads/2025/09/IMG-1816-Copy-1024x664.jpg"
  },
];

export default function Journey() {
  return (
    <section style={{
      background: "white",
      padding: "100px 0 80px",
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
          style={{ textAlign: "center", marginBottom: "56px" }}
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
            }}>OUR LEARNING JOURNEY</span>
            <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
          </div>
          <h2 style={{
            color: "#1A1A2E",
            fontSize: "36px",
            fontWeight: 700,
            margin: 0,
            fontFamily: "Georgia, serif",
          }}>
            One School. Three Stages of Excellence.
          </h2>
        </motion.div>

        {/* 3-Column Split Layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "24px",
        }}>
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                background: "white",
                border: "1px solid #E8E4DC",
                borderRadius: "6px", // Exact 6px card rounded border curve
                padding: "24px",
                display: "grid",
                gridTemplateColumns: "1.2fr 0.8fr",
                gap: "16px",
                alignItems: "stretch",
              }}
            >
              {/* Left Side: Content */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "12px",
                  }}>
                    {stage.icon}
                    <div>
                      <h3 style={{
                        color: "#1A1A2E",
                        fontSize: "15px",
                        fontWeight: 700,
                        margin: 0,
                        fontFamily: "Georgia, serif",
                      }}>{stage.title}</h3>
                      <p style={{
                        color: "#C9A84C",
                        fontSize: "11px",
                        fontWeight: 600,
                        margin: 0,
                        fontFamily: "sans-serif",
                      }}>{stage.subtitle}</p>
                    </div>
                  </div>

                  <p style={{
                    color: "#5A5A5A",
                    fontSize: "12.5px",
                    lineHeight: 1.7,
                    margin: 0,
                    fontFamily: "sans-serif",
                  }}>{stage.description}</p>
                </div>
              </div>

              {/* Right Side: Portrait Image */}
              <div style={{
                position: "relative",
                borderRadius: "4px",
                overflow: "hidden",
                height: "100%",
                minHeight: "160px",
              }}>
                <img
                  src={stage.image}
                  onError={(e) => {
                    e.currentTarget.src = stage.fallback;
                  }}
                  alt={stage.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}