import { useState } from "react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: "🪡",
    title: "100% Handwoven",
    body: "Every saree is crafted on traditional looms by master weavers with decades of expertise",
  },
  {
    icon: "✨",
    title: "Pure Zari & Natural Dyes",
    body: "No synthetic shortcuts — authentic materials only. Each colour is set using traditional plant and mineral dyes",
  },
  {
    icon: "🚚",
    title: "Pan-India Delivery",
    body: "We ship across all states with careful packaging ensuring your saree arrives in perfect condition",
  },
  {
    icon: "👐",
    title: "Direct from Weaver",
    body: "No middlemen — artisan to your door pricing. You get better quality at fair prices",
  },
];

function GlassCard({ feature, index }: { feature: (typeof FEATURES)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "rgba(255,255,255,0.12)"
          : "rgba(255,255,255,0.06)",
        border: "1px solid rgba(200,150,62,0.25)",
        backdropFilter: "blur(20px)",
        borderRadius: 8,
        padding: "32px 28px",
        boxShadow: hovered
          ? "0 16px 48px rgba(107,26,26,0.3)"
          : "0 8px 32px rgba(107,26,26,0.18)",
        transition: "all 0.35s ease",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      <div
        style={{
          fontSize: "2rem",
          marginBottom: 16,
          lineHeight: 1,
        }}
      >
        {feature.icon}
      </div>
      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.15rem",
          fontWeight: 600,
          color: "#E8BE6A",
          margin: "0 0 10px",
          lineHeight: 1.3,
        }}
      >
        {feature.title}
      </h3>
      <p
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: "0.88rem",
          fontWeight: 300,
          color: "rgba(253,249,242,0.72)",
          margin: 0,
          lineHeight: 1.75,
        }}
      >
        {feature.body}
      </p>
    </motion.div>
  );
}

export function WhyChooseUs() {
  return (
    <section
      style={{
        position: "relative",
        background: "linear-gradient(160deg, #3D0A0A 0%, #1A0505 60%, #0D0505 100%)",
        padding: "96px 0",
        overflow: "hidden",
      }}
    >
      {/* Decorative gold glow corners */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(200,150,62,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(200,150,62,0.10) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}
        className="px-6 md:px-10"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div style={{ width: 32, height: 1.5, background: "#C8963E" }} />
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 500,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#C8963E",
              }}
            >
              Why Choose Us
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 600,
              color: "#FDF9F2",
              margin: 0,
              maxWidth: 480,
            }}
          >
            Authenticity You Can{" "}
            <span style={{ color: "#E8BE6A" }}>Feel & Trust</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <GlassCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
