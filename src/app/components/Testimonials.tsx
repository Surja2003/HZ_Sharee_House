import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    id: 1,
    stars: 5,
    quote:
      "I ordered a Banarasi Zari saree for my daughter's wedding and was blown away by the quality. The zari work is intricate and the silk feels absolutely luxurious. Couldn't find anything this authentic elsewhere in Patna!",
    name: "Priya Sharma",
    city: "Patna, Bihar",
  },
  {
    id: 2,
    stars: 5,
    quote:
      "Bulk ordered 25 Kantha cotton sarees for our women's self-help group. The pricing was very fair and the quality consistent across all pieces. The owner personally guided us through the selection. Highly recommend!",
    name: "Rekha Devi",
    city: "Muzaffarpur, Bihar",
  },
  {
    id: 3,
    stars: 5,
    quote:
      "The Chanderi Silk-Cotton saree I received was exactly as described — lightweight, with a beautiful golden buti pattern. Delivered carefully packed. Will definitely be a regular customer. Thank you Hz Sharee House!",
    name: "Ananya Mishra",
    city: "Ranchi, Jharkhand",
  },
];

export function Testimonials() {
  return (
    <section
      style={{ background: "#FAF6EF", padding: "96px 0" }}
    >
      <div
        style={{ maxWidth: 1200, margin: "0 auto" }}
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
              Customer Stories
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
            What Our Customers Say
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              style={{
                background: "#fff",
                borderRadius: 4,
                padding: "32px 28px",
                borderLeft: "3px solid #C8963E",
                boxShadow: "0 4px 24px rgba(107,26,26,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 2 }}>
                {Array.from({ length: t.stars }).map((_, si) => (
                  <span
                    key={si}
                    style={{ color: "#C8963E", fontSize: "1rem" }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.08rem",
                  fontStyle: "italic",
                  color: "#2C1A1A",
                  margin: 0,
                  lineHeight: 1.75,
                  flex: 1,
                }}
              >
                "{t.quote}"
              </p>

              {/* Author */}
              <div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    color: "#6B1A1A",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 400,
                    color: "#7A5A4A",
                    letterSpacing: "0.08em",
                    marginTop: 2,
                  }}
                >
                  {t.city}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
