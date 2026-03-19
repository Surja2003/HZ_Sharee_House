import { motion } from "motion/react";

const STEPS = [
  {
    number: "01",
    title: "Yarn Selection",
    body: "Finest silk and cotton threads sourced from certified weaver cooperatives across India — only the purest raw materials make the cut.",
  },
  {
    number: "02",
    title: "Natural Dyeing",
    body: "Colors are set using traditional plant and mineral dyes — turmeric, indigo, pomegranate rind, and iron — following methods passed down through generations.",
  },
  {
    number: "03",
    title: "Handloom Weaving",
    body: "Each saree is woven on pit looms by artisan families, with every shuttle throw and pedal motion creating a one-of-a-kind textile work of art.",
  },
  {
    number: "04",
    title: "Quality & Dispatch",
    body: "Each piece is individually inspected for consistency, finish, and authenticity — then hand-packed with care and dispatched to your doorstep.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      style={{ background: "#fff", padding: "96px 0" }}
    >
      <div
        style={{ maxWidth: 1000, margin: "0 auto" }}
        className="px-6 md:px-10"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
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
              Our Process
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 600,
              color: "#2C1A1A",
              margin: 0,
            }}
          >
            How Every Saree{" "}
            <span style={{ color: "#6B1A1A" }}>Comes to Life</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 60 }}>
          {/* Vertical gold line */}
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 12,
              bottom: 12,
              width: 1.5,
              background:
                "linear-gradient(to bottom, #C8963E 0%, rgba(200,150,62,0.3) 100%)",
            }}
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: i * 0.15 }}
              style={{
                position: "relative",
                marginBottom: i < STEPS.length - 1 ? 56 : 0,
              }}
            >
              {/* Circle */}
              <div
                style={{
                  position: "absolute",
                  left: -52,
                  top: 4,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "1.5px solid #C8963E",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 0 4px rgba(200,150,62,0.08)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "#C8963E",
                    letterSpacing: "0.04em",
                  }}
                >
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: "#2C1A1A",
                    margin: "0 0 8px",
                    lineHeight: 1.3,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.92rem",
                    fontWeight: 300,
                    color: "#7A5A4A",
                    margin: 0,
                    lineHeight: 1.8,
                    maxWidth: 580,
                  }}
                >
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
