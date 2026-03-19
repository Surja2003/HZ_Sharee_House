import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";

const SAREE_TYPES = [
  "Pure Silk",
  "Cotton",
  "Silk-Cotton",
  "Banarasi",
  "Mix / Multiple Types",
];

const WHATSAPP_URL = "https://wa.me/919876543210";
const PHONE = "+91-98765-43210";

const inputStyle = {
  fontFamily: "'Jost', sans-serif",
  fontSize: "0.88rem",
  fontWeight: 400,
  color: "#FDF9F2",
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(200,150,62,0.22)",
  borderRadius: 4,
  padding: "12px 16px",
  width: "100%",
  outline: "none",
  transition: "border-color 0.3s, box-shadow 0.3s",
  minHeight: 48,
  boxSizing: "border-box" as const,
};

const labelStyle = {
  fontFamily: "'Jost', sans-serif",
  fontSize: "0.62rem",
  fontWeight: 500,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color: "#C8963E",
  display: "block",
  marginBottom: 6,
};

export function BulkOrderForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    business: "",
    city: "",
    sareeType: "",
    quantity: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "rgba(200,150,62,0.7)";
    e.target.style.boxShadow = "0 0 0 3px rgba(200,150,62,0.1)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "rgba(200,150,62,0.22)";
    e.target.style.boxShadow = "none";
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="bulk-order"
      style={{
        position: "relative",
        background: "linear-gradient(180deg, #1A0505 0%, #2C0808 50%, #1A0505 100%)",
        padding: "96px 0",
        overflow: "hidden",
      }}
    >
      {/* Subtle texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=20')",
          backgroundSize: "cover",
          opacity: 0.03,
          pointerEvents: "none",
        }}
      />

      <div
        style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}
        className="px-6 md:px-10"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div
            className="flex items-center justify-center gap-3 mb-4"
          >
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
              For Wholesale &amp; Institutions
            </span>
            <div style={{ width: 32, height: 1.5, background: "#C8963E" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
              color: "#FDF9F2",
              margin: "0 0 12px",
            }}
          >
            Place a Bulk Order Enquiry
          </h2>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.92rem",
              fontWeight: 300,
              color: "rgba(253,249,242,0.62)",
              margin: 0,
              lineHeight: 1.7,
            }}
          >
            For orders above 10 sarees — get wholesale pricing and customization options
          </p>
        </motion.div>

        {/* Glass Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            backdropFilter: "blur(30px)",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(200,150,62,0.22)",
            borderRadius: 12,
            padding: "40px",
            boxShadow: "0 8px 32px rgba(107,26,26,0.18)",
          }}
        >
          {submitted ? (
            <div className="text-center py-12">
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🙏</div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2rem",
                  fontStyle: "italic",
                  color: "#E8BE6A",
                  margin: "0 0 12px",
                }}
              >
                Enquiry Received!
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.92rem",
                  color: "rgba(253,249,242,0.7)",
                  fontWeight: 300,
                }}
              >
                Thank you for your bulk order enquiry. Our team will contact you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                style={{
                  marginTop: 24,
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#C8963E",
                  background: "none",
                  border: "1px solid rgba(200,150,62,0.3)",
                  borderRadius: 4,
                  padding: "10px 24px",
                  cursor: "pointer",
                }}
              >
                Submit Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    required
                    placeholder="Your full name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    required
                    type="tel"
                    placeholder="+91-XXXXX-XXXXX"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Business / Shop Name</label>
                  <input
                    name="business"
                    value={form.business}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder="Your business name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>City / State</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder="e.g. Patna, Bihar"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Type of Saree Required</label>
                  <select
                    name="sareeType"
                    value={form.sareeType}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    style={{
                      ...inputStyle,
                      cursor: "pointer",
                      appearance: "none" as const,
                    }}
                  >
                    <option value="" style={{ background: "#2C0808" }}>Select type...</option>
                    {SAREE_TYPES.map((t) => (
                      <option key={t} value={t} style={{ background: "#2C0808" }}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Approx. Quantity *</label>
                  <input
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    required
                    type="number"
                    min="10"
                    placeholder="Min. 10 pieces"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Full-width textarea */}
              <div className="mb-6">
                <label style={labelStyle}>
                  Additional Notes / Customization
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="Describe any specific requirements, colors, patterns, or customization needs..."
                  rows={4}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: 100,
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "#C8963E",
                  color: "#2C1A1A",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "16px 32px",
                  borderRadius: 4,
                  border: "none",
                  cursor: "pointer",
                  minHeight: 52,
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#E8BE6A";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C8963E";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                Submit Enquiry
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </motion.div>

        {/* Direct contact chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(37,211,102,0.12)",
              border: "1px solid rgba(37,211,102,0.3)",
              borderRadius: 99,
              padding: "10px 22px",
              color: "#25D366",
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            <MessageCircle size={15} />
            WhatsApp: {PHONE}
          </a>
          <a
            href={`tel:+919876543210`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(200,150,62,0.1)",
              border: "1px solid rgba(200,150,62,0.25)",
              borderRadius: 99,
              padding: "10px 22px",
              color: "#E8BE6A",
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 500,
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            <Phone size={15} />
            Call: {PHONE}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
