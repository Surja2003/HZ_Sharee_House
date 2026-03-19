import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919876543210";
const PHONE = "+919876543210";

const FILTERS = [
  "All",
  "Silk Sarees",
  "Cotton Sarees",
  "Banarasi",
  "Tant",
  "Chanderi",
  "Kantha",
];

const PRODUCTS = [
  {
    id: 1,
    name: "Kanchipuram Silk",
    category: "Silk Sarees",
    tag: "Pure Silk",
    price: "₹8,500",
    badge: "Featured",
    desc: "Rich temple border, vibrant zari weave",
    // South Indian woman in vibrant colorful silk saree
    image:
      "https://images.unsplash.com/photo-1762708592720-92912d5825e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 2,
    name: "Banarasi Zari",
    category: "Banarasi",
    tag: "Silk",
    price: "₹12,000",
    badge: "Bestseller",
    desc: "Intricate gold zari motifs on pure silk",
    // Banarasi bridal saree with gold brocade
    image:
      "https://images.unsplash.com/photo-1732381917488-39f31539cd4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 3,
    name: "Tant Cotton",
    category: "Tant",
    tag: "Cotton",
    price: "₹2,200",
    badge: "New",
    desc: "Lightweight Bengal cotton, everyday elegance",
    // White cotton saree with red border - Bengali traditional
    image:
      "https://images.unsplash.com/photo-1764044727423-c06137dff59b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 4,
    name: "Chanderi Silk-Cotton",
    category: "Chanderi",
    tag: "Silk-Cotton",
    price: "₹4,500",
    badge: "",
    desc: "Sheer texture with fine golden buti work",
    // Pastel silk cotton saree Indian ethnic fashion
    image:
      "https://images.unsplash.com/photo-1609748342012-7dfce6fee14f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 5,
    name: "Kantha Stitch",
    category: "Kantha",
    tag: "Cotton",
    price: "₹3,800",
    badge: "New",
    desc: "Hand-embroidered kantha motifs on muslin",
    // Indian woman in handloom saree festive
    image:
      "https://images.unsplash.com/photo-1769500810141-644865a6d35c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 6,
    name: "Maheshwari",
    category: "Silk Sarees",
    tag: "Silk-Cotton",
    price: "₹5,200",
    badge: "Featured",
    desc: "Reversible border, Madhya Pradesh weave",
    // Indian saree draped woman elegant traditional
    image:
      "https://images.unsplash.com/photo-1610030468706-9a6dbad49b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 7,
    name: "Tussar Silk",
    category: "Silk Sarees",
    tag: "Silk",
    price: "₹6,800",
    badge: "",
    desc: "Natural gold sheen, textured surface",
    // Indian woman in tussar natural golden saree
    image:
      "https://images.unsplash.com/photo-1740198827446-08055241eb87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
  {
    id: 8,
    name: "Jamdani Cotton",
    category: "Cotton Sarees",
    tag: "Cotton",
    price: "₹4,200",
    badge: "Limited",
    desc: "UNESCO heritage weave with floral patterns",
    // Indian woman in red saree traditional bridal portrait
    image:
      "https://images.unsplash.com/photo-1688828028702-55d50a360f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  },
];

const BADGE_COLORS: Record<string, { bg: string; color: string }> = {
  Featured: { bg: "#C8963E", color: "#fff" },
  Bestseller: { bg: "#6B1A1A", color: "#E8BE6A" },
  New: { bg: "#2C5F2E", color: "#fff" },
  Limited: { bg: "#1A1A3D", color: "#E8BE6A" },
};

function ProductCard({ product }: { product: (typeof PRODUCTS)[0] }) {
  const [hovered, setHovered] = useState(false);

  const whatsappMsg = encodeURIComponent(
    `Hi! I'm interested in the ${product.name} saree (${product.price}). Please share more details.`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: hovered
          ? "0 16px 48px rgba(107,26,26,0.18)"
          : "0 2px 16px rgba(107,26,26,0.07)",
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        cursor: "default",
        position: "relative",
      }}
    >
      {/* Badge */}
      {product.badge && BADGE_COLORS[product.badge] && (
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            zIndex: 2,
            background: BADGE_COLORS[product.badge].bg,
            color: BADGE_COLORS[product.badge].color,
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.6rem",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "4px 10px",
            borderRadius: 2,
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Image */}
      <div
        style={{
          aspectRatio: "3 / 4",
          overflow: "hidden",
          background: "#f0e8e0",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.5s ease",
            display: "block",
          }}
        />
      </div>

      {/* Card body */}
      <div style={{ padding: "18px 18px 0" }}>
        {/* Category Tag */}
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.62rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C8963E",
          }}
        >
          {product.tag}
        </span>

        {/* Name */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "#2C1A1A",
            marginTop: 4,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 300,
            color: "#7A5A4A",
            margin: "4px 0 14px",
            lineHeight: 1.5,
          }}
        >
          {product.desc}
        </p>
      </div>

      {/* Gold divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(to right, transparent, rgba(200,150,62,0.35), transparent)",
          margin: "0 18px",
        }}
      />

      {/* Price */}
      <div style={{ padding: "12px 18px 0" }}>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "#6B1A1A",
            lineHeight: 1,
          }}
        >
          {product.price}
        </div>
        <div
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.62rem",
            fontWeight: 400,
            color: "#7A5A4A",
            marginTop: 2,
          }}
        >
          onwards / per piece
        </div>
      </div>

      {/* CTA Buttons */}
      <div style={{ display: "flex", gap: 8, padding: "14px 18px 18px" }}>
        <a
          href={`${WHATSAPP_URL}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            background: "#25D366",
            color: "#fff",
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "10px 8px",
            borderRadius: 2,
            textDecoration: "none",
            minHeight: 44,
            transition: "all 0.2s",
          }}
        >
          <MessageCircle size={14} />
          WhatsApp
        </a>
        <a
          href={`tel:${PHONE}`}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            background: "#6B1A1A",
            color: "#E8BE6A",
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "10px 8px",
            borderRadius: 2,
            textDecoration: "none",
            minHeight: 44,
            transition: "all 0.2s",
          }}
        >
          <Phone size={14} />
          Call
        </a>
      </div>
    </motion.div>
  );
}

export function Collection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? PRODUCTS
      : PRODUCTS.filter(
          (p) =>
            p.category
              .toLowerCase()
              .includes(activeFilter.toLowerCase().replace(" sarees", "")) ||
            p.tag.toLowerCase().includes(activeFilter.toLowerCase().replace(" sarees", ""))
        );

  return (
    <section
      id="collection"
      style={{ background: "#FAF3EA", padding: "96px 0" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }} className="px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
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
                Our Collection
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
              Our Saree Collection
            </h2>
          </div>
        </div>

        {/* Filter Pills */}
        <div
          className="flex gap-2 mb-10 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                flexShrink: 0,
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "8px 20px",
                borderRadius: 99,
                border:
                  activeFilter === f
                    ? "1px solid #6B1A1A"
                    : "1px solid rgba(107,26,26,0.3)",
                background: activeFilter === f ? "#6B1A1A" : "transparent",
                color: activeFilter === f ? "#E8BE6A" : "#7A5A4A",
                cursor: "pointer",
                transition: "all 0.2s",
                minHeight: 36,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}