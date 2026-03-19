import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Bulk Order", href: "#bulk-order" },
  { label: "Contact", href: "#contact" },
];

const PHONE = "+91-98765-43210";
const WHATSAPP_URL = "https://wa.me/919876543210";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(250,246,239,0.82)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(200,150,62,0.25)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 24px rgba(107,26,26,0.10)"
            : "none",
        }}
      >
        <div
          style={{ maxWidth: 1400, margin: "0 auto" }}
          className="flex items-center justify-between px-6 md:px-10 py-4"
        >
          {/* Logo */}
          <div
            className="flex flex-col cursor-pointer"
            onClick={() => handleNavClick("#home")}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: scrolled ? "#6B1A1A" : "#E8BE6A",
                fontSize: "1.45rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                lineHeight: 1.1,
              }}
            >
              Hz Sharee House
            </span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.62rem",
                fontWeight: 500,
                letterSpacing: "0.22em",
                color: scrolled ? "#C8963E" : "rgba(200,150,62,0.8)",
                textTransform: "uppercase",
                marginTop: 1,
              }}
            >
              Kankarbagh, Patna
            </span>
          </div>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.82rem",
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: scrolled ? "#2C1A1A" : "rgba(255,255,255,0.88)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "color 0.2s",
                    padding: "4px 0",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "#C8963E")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = scrolled
                      ? "#2C1A1A"
                      : "rgba(255,255,255,0.88)")
                  }
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "#25D366",
                color: "#fff",
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "8px 18px",
                borderRadius: 99,
                textDecoration: "none",
                transition: "all 0.25s",
              }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 500,
                color: scrolled ? "#6B1A1A" : "#E8BE6A",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 5,
                letterSpacing: "0.05em",
              }}
            >
              <Phone size={14} />
              {PHONE}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {menuOpen ? (
              <X size={24} color={scrolled ? "#6B1A1A" : "#E8BE6A"} />
            ) : (
              <>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      display: "block",
                      width: 24,
                      height: 2,
                      background: scrolled ? "#6B1A1A" : "#E8BE6A",
                      borderRadius: 2,
                      transition: "all 0.3s",
                    }}
                  />
                ))}
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              background: "rgba(26,10,10,0.97)",
              backdropFilter: "blur(24px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "80px 40px 120px",
            }}
          >
            <ul className="flex flex-col items-center gap-6 mb-12">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "2.2rem",
                      fontStyle: "italic",
                      fontWeight: 400,
                      color: "rgba(255,255,255,0.9)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      letterSpacing: "0.02em",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "#E8BE6A")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "rgba(255,255,255,0.9)")
                    }
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex flex-col items-center gap-4 w-full max-w-xs"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  background: "#25D366",
                  color: "#fff",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "14px 24px",
                  borderRadius: 8,
                  textDecoration: "none",
                  minHeight: 44,
                }}
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  background: "transparent",
                  color: "#E8BE6A",
                  border: "1px solid rgba(200,150,62,0.4)",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "14px 24px",
                  borderRadius: 8,
                  textDecoration: "none",
                  minHeight: 44,
                }}
              >
                <Phone size={18} />
                Call Now
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
