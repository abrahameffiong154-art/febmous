"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const galleries = [
  {
    image: "/images/nursery-gallery.jpg",
    fallback: "https://images.unsplash.com/photo-1540479859555-17af45c78a62?w=600&q=85",
    label: "NURSERY SCHOOL -",
    href: "/nursery",
  },
  {
    image: "/images/primary-gallery.jpg",
    fallback: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=85",
    label: "PRIMARY SCHOOL -",
    href: "/primary",
  },
  {
    image: "/images/secondary-gallery.jpg",
    fallback: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=85",
    label: "SECONDARY SCHOOL -",
    href: "/secondary",
  },
];

export default function CampusGallery() {
  return (
    <>
      {/* 3-Column Spaced Gallery (Padding tightened to 20px on top and 40px on bottom) */}
      <section style={{ 
        background: "white", 
        padding: "20px 0 40px", // Tightened spacing to pull it closer to the elements above and below
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 56px)",
          boxSizing: "border-box",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "24px",
          }}>
            {galleries.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  position: "relative",
                  height: "280px",
                  overflow: "hidden",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                <img
                  src={item.image}
                  onError={(e) => {
                    e.currentTarget.src = item.fallback;
                  }}
                  alt={item.label}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* Centered Rectangular Navy Label Banner */}
                <div style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "#1A1A2E",
                  padding: "12px 32px",
                  color: "white",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  fontFamily: "sans-serif",
                  whiteSpace: "nowrap",
                  borderRadius: "4px",
                }}>
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Block (Padding adjusted to 80px to bring the text closer to the borders) */}
      <section style={{
        position: "relative",
        overflow: "hidden",
        padding: "80px 0", // Tightened from 100px to 80px
        background: "#1A1A2E",
      }}>
        {/* Background Building Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.18,
        }} />

        <div style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 56px)",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "flex-start",
        }}>
          <div style={{ maxWidth: "560px", textAlign: "left" }}>
            <p style={{
              color: "#C9A84C",
              fontSize: "11px",
              letterSpacing: "0.2em",
              fontWeight: 700,
              margin: "0 0 16px",
              fontFamily: "sans-serif",
            }}>EVERY CHILD. EVERY STAGE. EVERY OPPORTUNITY.</p>

            <h2 style={{
              color: "white",
              fontSize: "44px",
              fontWeight: 700,
              lineHeight: 1.2,
              margin: "0 0 20px",
              fontFamily: "Georgia, serif",
            }}>
              Your Child's Journey<br />
              Starts <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Here</span>
            </h2>

            <p style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "14px",
              lineHeight: 1.8,
              margin: "0 0 36px",
              fontFamily: "sans-serif",
            }}>
              Whether beginning their first day in Nursery School, building strong foundations in Primary, or preparing for university and future careers in Secondary School, every student at Febmous is guided toward excellence.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "flex-start" }}>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: "13px 28px",
                    background: "#C9A84C",
                    borderRadius: "4px",
                    color: "#1A1A2E",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    fontFamily: "sans-serif",
                    cursor: "pointer",
                  }}
                >
                  SCHEDULE A VISIT
                </motion.div>
              </Link>
              <Link href="/admissions" style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: "13px 28px",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    borderRadius: "4px",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    fontFamily: "sans-serif",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  APPLY FOR ADMISSION →
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}