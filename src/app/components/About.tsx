import { motion } from "motion/react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1599303000936-1cf21eac4456?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=700";

const STATS = [
  { value: "500+", label: "Saree Designs" },
  { value: "15+", label: "Years Experience" },
  { value: "1000+", label: "Happy Customers" },
  { value: "100%", label: "Handwoven" },
];

export function About() {
  return (
    <section
      id="about"
      style={{ background: "#FDF9F2", padding: "96px 0" }}
    >
      <div
        style={{ maxWidth: 1200, margin: "0 auto" }}
        className="px-6 md:px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative" }}
          >
            {/* Decorative gold border offset */}
            <div
              style={{
                position: "absolute",
                bottom: -20,
                right: -20,
                width: "85%",
                height: "85%",
                border: "1.5px solid rgba(200,150,62,0.45)",
                borderRadius: 2,
                zIndex: 0,
              }}
            />
            <img
              src={ABOUT_IMAGE}
              alt="Handloom weaver crafting a saree"
              style={{
                width: "100%",
                aspectRatio: "3 / 4",
                objectFit: "cover",
                borderRadius: 2,
                position: "relative",
                zIndex: 1,
                display: "block",
              }}
            />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-5">
              <div
                style={{
                  width: 32,
                  height: 1.5,
                  background: "#C8963E",
                }}
              />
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
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                color: "#2C1A1A",
                lineHeight: 1.25,
                margin: 0,
                marginBottom: 24,
              }}
            >
              Woven in Heritage,{" "}
              <span style={{ color: "#6B1A1A" }}>Crafted with Love</span>
            </h2>

            {/* Pull Quote */}
            <blockquote
              style={{
                borderLeft: "3px solid #C8963E",
                paddingLeft: 20,
                margin: "0 0 24px 0",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.15rem",
                fontStyle: "italic",
                color: "#6B1A1A",
                lineHeight: 1.6,
              }}
            >
              "Every thread tells a story of generations of craftsmen from the
              heart of Bihar"
            </blockquote>

            {/* Body text */}
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 300,
                color: "#7A5A4A",
                lineHeight: 1.8,
                marginBottom: 14,
              }}
            >
              Hz Sharee House is a premium handloom saree boutique
              rooted in the heart of Kankarbagh, Patna. We bring you the finest
              authenticated handloom sarees — from the looms of master weavers
              across Bihar, Varanasi, West Bengal, and beyond.
            </p>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 300,
                color: "#7A5A4A",
                lineHeight: 1.8,
                marginBottom: 36,
              }}
            >
              Each saree in our collection is sourced directly from artisan
              families, ensuring fair wages for the craftsmen and authentic
              quality for you. We specialize in Banarasi Silk, Kanchipuram,
              Tant, Chanderi, Kantha, and more.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    border: "1px solid rgba(200,150,62,0.35)",
                    borderRadius: 4,
                    padding: "18px 20px",
                    background: "rgba(200,150,62,0.04)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "2rem",
                      fontWeight: 600,
                      color: "#6B1A1A",
                      lineHeight: 1,
                      marginBottom: 4,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#7A5A4A",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}