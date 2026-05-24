"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "8rem 4rem",
        background: "#F7F5F1",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{ maxWidth: "700px", margin: "0 auto" }}
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.68rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#B8973A",
            marginBottom: "1rem",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "40px",
              height: "1px",
              background: "#B8973A",
              verticalAlign: "middle",
              marginRight: "12px",
            }}
          />
          Contact Us
        </p>

        <h2
          className="display"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 300,
            marginBottom: "3rem",
            textAlign: "center",
          }}
        >
          Let's Begin Your Move
        </h2>

        <form
          style={{
            display: "grid",
            gap: "1.5rem",
            background: "#fff",
            padding: "3rem",
            border: "1px solid rgba(27,42,63,0.12)",
            boxShadow: "0 12px 40px rgba(27,42,63,0.08)",
          }}
        >
          <div style={{ display: "grid", gap: "1rem" }}>
            <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem" }}>
              Full Name
            </label>
            <input
              type="text"
              style={{
                padding: "0.9rem 1rem",
                border: "1px solid rgba(27,42,63,0.2)",
                fontSize: "1rem",
                outline: "none",
                transition: "border 0.2s",
              }}
              onFocus={(e) => (e.target.style.border = "1px solid #B8973A")}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(27,42,63,0.2)")}
            />
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem" }}>
              Email Address
            </label>
            <input
              type="email"
              style={{
                padding: "0.9rem 1rem",
                border: "1px solid rgba(27,42,63,0.2)",
                fontSize: "1rem",
                outline: "none",
                transition: "border 0.2s",
              }}
              onFocus={(e) => (e.target.style.border = "1px solid #B8973A")}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(27,42,63,0.2)")}
            />
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem" }}>
              Message
            </label>
            <textarea
              rows={5}
              style={{
                padding: "1rem",
                border: "1px solid rgba(27,42,63,0.2)",
                fontSize: "1rem",
                outline: "none",
                transition: "border 0.2s",
              }}
              onFocus={(e) => (e.target.style.border = "1px solid #B8973A")}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(27,42,63,0.2)")}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: "1rem 2rem",
              background: "#B8973A",
              color: "#fff",
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              marginTop: "1rem",
            }}
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
}
