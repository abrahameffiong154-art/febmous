"use client";
import { motion } from "framer-motion";
import { Trophy, Users, Monitor, Activity, Shield, Globe } from "lucide-react";

const reasons = [
  { icon: Trophy, title: "Academic Excellence", desc: "High standards and proven results." },
  { icon: Users, title: "Experienced Educators", desc: "Qualified, caring and dedicated teachers." },
  { icon: Monitor, title: "Modern Technology", desc: "Innovative tools for effective learning." },
  { icon: Activity, title: "Sports & Activities", desc: "Developing talent beyond the classroom." },
  { icon: Shield, title: "Safe & Secure Environment", desc: "A safe, clean and supportive campus." },
  { icon: Globe, title: "Global Perspective", desc: "Preparing students for a global world." },
];

export default function WhyFebmous() {
  return (
    <section style={{
      background: "white",
      padding: "80px 0 24px", // Tightened bottom padding from 80px to 24px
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
          style={{ textAlign: "center", marginBottom: "40px" }}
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
            }}>WHY FAMILIES TRUST FEBMOUS</span>
            <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
          </div>
          <h2 style={{
            color: "#1A1A2E",
            fontSize: "36px",
            fontWeight: 700,
            margin: 0,
            fontFamily: "Georgia, serif",
          }}>
            A Well-Rounded Education for a Bright Tomorrow
          </h2>
        </motion.div>

        {/* 6-Column Raw Left-Aligned Text Layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "24px",
        }}>
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                {/* Gold Outline Icon */}
                <div style={{ flexShrink: 0, marginTop: "2px" }}>
                  <Icon size={24} color="#C9A84C" strokeWidth={1.5} />
                </div>

                {/* Stacking Content Right */}
                <div>
                  <h4 style={{
                    color: "#1A1A2E",
                    fontSize: "13px",
                    fontWeight: 700,
                    margin: "0 0 4px",
                    fontFamily: "sans-serif",
                    lineHeight: 1.3,
                  }}>{reason.title}</h4>
                  <p style={{
                    color: "#5A5A5A",
                    fontSize: "12px",
                    margin: 0,
                    fontFamily: "sans-serif",
                    lineHeight: 1.4,
                  }}>{reason.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}