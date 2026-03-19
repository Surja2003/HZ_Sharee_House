import { MessageCircle, Instagram, Facebook } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919876543210";

const QUICK_LINKS = ["Home", "Collection", "About Us", "Our Process"];
const COLLECTIONS = [
  "Banarasi Silk",
  "Kanchipuram Silk",
  "Cotton Tant",
  "Chanderi",
  "Kantha Stitch",
  "Tussar Silk",
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{ background: "#1A0505", padding: "64px 0 0" }}
    >
      <div
        style={{ maxWidth: 1200, margin: "0 auto" }}
        className="px-6 md:px-10"
      >
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "#FDF9F2",
                letterSpacing: "0.04em",
                lineHeight: 1.1,
                marginBottom: 8,
              }}
            >
              Hz Sharee House
            </div>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.62rem",
                fontWeight: 500,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#C8963E",
                marginBottom: 20,
              }}
            >
              Kankarbagh, Patna, Bihar
            </div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.88rem",
                fontWeight: 300,
                color: "rgba(253,249,242,0.55)",
                lineHeight: 1.75,
                maxWidth: 320,
                margin: "0 0 24px",
              }}
            >
              Premium authenticated handloom sarees — woven with generations of
              craft from the heart of Bihar. Authenticity you can feel.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: <MessageCircle size={18} />, href: WHATSAPP_URL, label: "WhatsApp" },
                { icon: <Instagram size={18} />, href: "#", label: "Instagram" },
                { icon: <Facebook size={18} />, href: "#", label: "Facebook" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{
                    width: 40,
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(200,150,62,0.3)",
                    borderRadius: 4,
                    color: "#C8963E",
                    textDecoration: "none",
                    transition: "all 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(200,150,62,0.12)";
                    el.style.borderColor = "rgba(200,150,62,0.6)";
                    el.style.color = "#E8BE6A";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "transparent";
                    el.style.borderColor = "rgba(200,150,62,0.3)";
                    el.style.color = "#C8963E";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#C8963E",
                marginBottom: 20,
              }}
            >
              Quick Links
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {QUICK_LINKS.map((link) => {
                const hrefs: Record<string, string> = {
                  Home: "#home",
                  Collection: "#collection",
                  "About Us": "#about",
                  "Our Process": "#process",
                };
                return (
                  <li key={link}>
                    <button
                      onClick={() => handleNavClick(hrefs[link] || "#home")}
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "0.88rem",
                        fontWeight: 300,
                        color: "rgba(253,249,242,0.6)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        textAlign: "left",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.color = "#E8BE6A";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.color =
                          "rgba(253,249,242,0.6)";
                      }}
                    >
                      {link}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#C8963E",
                marginBottom: 20,
              }}
            >
              Collections
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {COLLECTIONS.map((col) => (
                <li key={col}>
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.88rem",
                      fontWeight: 300,
                      color: "rgba(253,249,242,0.6)",
                    }}
                  >
                    {col}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gold divider */}
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(to right, transparent, rgba(200,150,62,0.35), transparent)",
          }}
        />

        {/* Bottom Row */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 py-6"
        >
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 300,
              color: "rgba(253,249,242,0.4)",
              textAlign: "center",
            }}
          >
            © 2025 Hz Sharee House, Kankarbagh Patna. All rights
            reserved.
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.88rem",
              fontStyle: "italic",
              color: "rgba(200,150,62,0.5)",
              textAlign: "center",
            }}
          >
            Crafted with love &amp; tradition ✦
          </span>
        </div>
      </div>
    </footer>
  );
}
