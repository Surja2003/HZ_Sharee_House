import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919876543210";
const PHONE = "+919876543210";

export function MobileFloatingBar() {
  return (
    <div
      className="md:hidden"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        borderTop: "1px solid rgba(200,150,62,0.2)",
        boxShadow: "0 -4px 24px rgba(107,26,26,0.2)",
      }}
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: "#25D366",
          color: "#fff",
          fontFamily: "'Jost', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          textDecoration: "none",
          padding: "14px 16px",
          minHeight: 52,
        }}
      >
        <MessageCircle size={18} />
        WhatsApp Us
      </a>
      <a
        href={`tel:${PHONE}`}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: "#6B1A1A",
          color: "#E8BE6A",
          fontFamily: "'Jost', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          textDecoration: "none",
          padding: "14px 16px",
          minHeight: 52,
        }}
      >
        <Phone size={18} />
        Call Now
      </a>
    </div>
  );
}
