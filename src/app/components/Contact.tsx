import { motion } from "motion/react";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

const PHONE = "+91-98765-43210";
const WHATSAPP_URL = "https://wa.me/919876543210";

export function Contact() {
  return (
    <section
      id="contact"
      style={{ background: "#6B1A1A", padding: "80px 0" }}
    >
      <div
        style={{ maxWidth: 1200, margin: "0 auto" }}
        className="px-6 md:px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Store Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
          >
            {/* Logo (white version) */}
            <div className="mb-8">
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  color: "#FDF9F2",
                  letterSpacing: "0.04em",
                  lineHeight: 1.1,
                }}
              >
                Hz Sharee House
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 500,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#E8BE6A",
                  marginTop: 4,
                }}
              >
                Kankarbagh, Patna
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                height: 1,
                background: "rgba(232,190,106,0.2)",
                marginBottom: 32,
              }}
            />

            <div className="flex flex-col gap-6">
              {/* Address */}
              <div className="flex gap-3">
                <MapPin
                  size={18}
                  style={{ color: "#E8BE6A", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.62rem",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#C8963E",
                      marginBottom: 4,
                    }}
                  >
                    Address
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.92rem",
                      fontWeight: 300,
                      color: "rgba(253,249,242,0.85)",
                      lineHeight: 1.7,
                    }}
                  >
                    Hz Sharee House
                    <br />
                    Kankarbagh, Patna
                    <br />
                    Bihar — 800020
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-3">
                <Phone
                  size={18}
                  style={{ color: "#E8BE6A", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.62rem",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#C8963E",
                      marginBottom: 4,
                    }}
                  >
                    Phone
                  </div>
                  <a
                    href={`tel:+919876543210`}
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.92rem",
                      fontWeight: 400,
                      color: "#FDF9F2",
                      textDecoration: "none",
                    }}
                  >
                    {PHONE}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-3">
                <MessageCircle
                  size={18}
                  style={{ color: "#25D366", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.62rem",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#C8963E",
                      marginBottom: 4,
                    }}
                  >
                    WhatsApp
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.92rem",
                      fontWeight: 400,
                      color: "#25D366",
                      textDecoration: "none",
                    }}
                  >
                    {PHONE}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-3">
                <Clock
                  size={18}
                  style={{ color: "#E8BE6A", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.62rem",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#C8963E",
                      marginBottom: 4,
                    }}
                  >
                    Store Hours
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.92rem",
                      fontWeight: 300,
                      color: "rgba(253,249,242,0.85)",
                      lineHeight: 1.7,
                    }}
                  >
                    Mon–Sat: 10:00 AM – 8:00 PM
                    <br />
                    <span style={{ color: "rgba(253,249,242,0.5)", fontSize: "0.82rem" }}>
                      Sunday: Closed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            style={{
              borderRadius: 8,
              overflow: "hidden",
              border: "1px solid rgba(200,150,62,0.25)",
              boxShadow: "0 8px 32px rgba(107,26,26,0.25)",
              minHeight: 360,
            }}
          >
            <iframe
              title="Hz Sharee House Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14389.87!2d85.1342!3d25.5941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59b4c32b1a9b%3A0x1!2sKankarbagh%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1710000000000"
              width="100%"
              height="360"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
