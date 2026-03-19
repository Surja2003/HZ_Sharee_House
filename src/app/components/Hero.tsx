import { motion } from "motion/react";

const WHATSAPP_URL = "https://wa.me/919876543210";

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "linear-gradient(160deg, #3D0A0A 0%, #1A0505 55%, #0D1505 100%)",
      }}
    >
      {/* Noise texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=20')",
          backgroundSize: "cover",
          opacity: 0.04,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />

      {/* Radial gold glow center-right */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "10%",
          transform: "translateY(-50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(200,150,62,0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Rotating circle motifs */}
      <div
        className="animate-rotate-cw"
        style={{
          position: "absolute",
          top: "-8%",
          left: "-8%",
          width: 500,
          height: 500,
          border: "1px solid rgba(200,150,62,0.08)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        className="animate-rotate-cw"
        style={{
          position: "absolute",
          top: "-6%",
          left: "-6%",
          width: 400,
          height: 400,
          border: "1px solid rgba(200,150,62,0.06)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        className="animate-rotate-ccw"
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-8%",
          width: 550,
          height: 550,
          border: "1px solid rgba(200,150,62,0.07)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        className="animate-rotate-ccw"
        style={{
          position: "absolute",
          bottom: "-8%",
          right: "-6%",
          width: 420,
          height: 420,
          border: "1px solid rgba(200,150,62,0.05)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Hero Content */}
      <div
        className="relative flex flex-col items-center text-center px-6"
        style={{ zIndex: 2, maxWidth: 800 }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(200,150,62,0.45)",
            borderRadius: 99,
            padding: "6px 20px",
            marginBottom: 32,
            background: "rgba(200,150,62,0.08)",
          }}
        >
          <span style={{ color: "#C8963E", fontSize: "0.68rem" }}>✦</span>
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#E8BE6A",
            }}
          >
            Est. in Kankarbagh, Patna
          </span>
          <span style={{ color: "#C8963E", fontSize: "0.68rem" }}>✦</span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            fontWeight: 500,
            lineHeight: 1.05,
            color: "#FDF9F2",
            letterSpacing: "0.01em",
            margin: 0,
          }}
        >
          Threads of
          <br />
          <em
            style={{
              fontStyle: "italic",
              color: "#E8BE6A",
              fontWeight: 400,
            }}
          >
            Tradition
          </em>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "clamp(0.88rem, 2vw, 1.05rem)",
            fontWeight: 300,
            color: "rgba(253,249,242,0.72)",
            letterSpacing: "0.04em",
            marginTop: 24,
            marginBottom: 44,
            maxWidth: 520,
            lineHeight: 1.7,
          }}
        >
          Authentic Handloom Sarees — Woven with generations of craft
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => handleScroll("#collection")}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              background: "#C8963E",
              color: "#2C1A1A",
              border: "none",
              borderRadius: 2,
              padding: "14px 36px",
              cursor: "pointer",
              transition: "all 0.25s",
              minHeight: 48,
              minWidth: 180,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#E8BE6A";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#C8963E";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Explore Collection
          </button>
          <button
            onClick={() => handleScroll("#contact")}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#FDF9F2",
              border: "1px solid rgba(253,249,242,0.4)",
              borderRadius: 2,
              padding: "14px 36px",
              cursor: "pointer",
              transition: "all 0.25s",
              minHeight: 48,
              minWidth: 180,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(232,190,106,0.6)";
              (e.currentTarget as HTMLElement).style.color = "#E8BE6A";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(253,249,242,0.4)";
              (e.currentTarget as HTMLElement).style.color = "#FDF9F2";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Contact Us
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2"
        style={{ transform: "translateX(-50%)", zIndex: 2 }}
        onClick={() => handleScroll("#marquee")}
      >
        <div
          className="flex flex-col items-center gap-2 cursor-pointer"
          style={{ color: "rgba(232,190,106,0.7)" }}
        >
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 500,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: 1,
              height: 48,
              background:
                "linear-gradient(to bottom, rgba(200,150,62,0.8), transparent)",
              borderRadius: 1,
            }}
            className="animate-scroll-line"
          />
        </div>
      </motion.div>
    </section>
  );
}