"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Campus Life", href: "/campus-life" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const activePage =
    navLinks.find((l) => l.href === pathname)?.name || "Home";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        style={{
          background: "#1A1A2E",
          padding: "8px 0",
          textAlign: "center",
          width: "100%",
        }}
      >
        <p
          style={{
            color: "#C9A84C",
            fontSize: "12px",
            fontFamily: "sans-serif",
            letterSpacing: "0.15em",
            fontWeight: 600,
            margin: 0,
          }}
        >
          ✦ APPLICATIONS NOW OPEN FOR 2025/2026 SESSION — APPLY BEFORE 31ST MARCH ✦
        </p>
      </div>

      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          background: scrolled ? "rgba(250,250,248,0.97)" : "white",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: "1px solid #E8E4DC",
          padding: "16px 0",
          position: "sticky",
          top: 0,
          zIndex: 100,
          width: "100%",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 48px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "#1A1A2E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #C9A84C",
                }}
              >
                <span
                  style={{
                    color: "#C9A84C",
                    fontSize: "18px",
                    fontWeight: 700,
                    fontFamily: "Georgia, serif",
                  }}
                >
                  F
                </span>
              </div>

              <div>
                <p
                  style={{
                    color: "#1A1A2E",
                    fontSize: "15px",
                    fontWeight: 700,
                    margin: 0,
                    fontFamily: "Georgia, serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  FEBMOUS
                </p>
                <p
                  style={{
                    color: "#C9A84C",
                    fontSize: "9px",
                    margin: 0,
                    fontFamily: "sans-serif",
                    letterSpacing: "0.2em",
                    fontWeight: 600,
                  }}
                >
                  INTERNATIONAL SCHOOL
                </p>
              </div>
            </motion.div>
          </Link>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                style={{ textDecoration: "none" }}
              >
                <motion.div
                  whileHover={{ y: -1 }}
                  style={{
                    color:
                      activePage === link.name ? "#C9A84C" : "#2D2D2D",
                    fontSize: "13px",
                    fontFamily: "sans-serif",
                    fontWeight: 500,
                    cursor: "pointer",
                    position: "relative",
                    paddingBottom: "4px",
                  }}
                >
                  {link.name}

                  {activePage === link.name && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "2px",
                        background: "#C9A84C",
                        borderRadius: "999px",
                      }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid #E8E4DC",
                background: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {darkMode ? (
                <Sun size={16} color="#C9A84C" />
              ) : (
                <Moon size={16} color="#1A1A2E" />
              )}
            </motion.button>

            <Link href="/admissions" style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "10px 22px",
                  background: "#C9A84C",
                  borderRadius: "4px",
                  color: "#1A1A2E",
                  fontSize: "12px",
                  fontWeight: 700,
                  fontFamily: "sans-serif",
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                APPLY NOW →
              </motion.div>
            </Link>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              {menuOpen ? (
                <X size={24} color="#1A1A2E" />
              ) : (
                <Menu size={24} color="#1A1A2E" />
              )}
            </motion.button>
          </div>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "white",
              borderTop: "1px solid #E8E4DC",
              padding: "20px clamp(20px, 5vw, 48px)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                style={{ textDecoration: "none" }}
                onClick={() => setMenuOpen(false)}
              >
                <div
                  style={{
                    color: "#2D2D2D",
                    fontSize: "14px",
                    fontFamily: "sans-serif",
                    fontWeight: 500,
                    padding: "8px 0",
                    borderBottom: "1px solid #F3EFE8",
                  }}
                >
                  {link.name}
                </div>
              </Link>
            ))}

            <Link href="/admissions" style={{ textDecoration: "none" }}>
              <div
                style={{
                  padding: "12px 24px",
                  background: "#C9A84C",
                  borderRadius: "4px",
                  color: "#1A1A2E",
                  fontSize: "12px",
                  fontWeight: 700,
                  fontFamily: "sans-serif",
                  textAlign: "center",
                  letterSpacing: "0.08em",
                }}
              >
                APPLY NOW →
              </div>
            </Link>
          </motion.div>
        )}
      </motion.nav>
    </>
  );
}