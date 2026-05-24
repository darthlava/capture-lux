"use client";

import { motion } from "framer-motion";
import Contact from "./components/Contact";

const services = [
  {
    icon: "◈",
    title: "White-Glove Packing",
    desc: "Every item is individually wrapped, catalogued, and packed by trained specialists using premium materials.",
  },
  {
    icon: "◉",
    title: "Secure Transport",
    desc: "Climate-controlled, GPS-tracked vehicles with air-ride suspension keep your belongings safe in transit.",
  },
  {
    icon: "◇",
    title: "Full-Service Setup",
    desc: "We don’t just deliver — we unpack, place, and reassemble everything exactly where you want it.",
  },
  {
    icon: "◈",
    title: "Dedicated Coordinator",
    desc: "A personal move coordinator is with you from first call to final walkthrough, every step of the way.",
  },
];

export default function Home() {
  return (
    <div
      style={{
        background: "#F7F5F1",
        color: "#1B2A3F",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        overflowX: "hidden",
      }}
    >
      {/* ─── GLOBAL STYLES ─── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Jost:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Jost', sans-serif; }
        .display { font-family: 'Cormorant Garamond', serif; }

        a { color: inherit; text-decoration: none; transition: color 0.2s; }
        a:hover { color: #B8973A; }

        .gold { color: #B8973A; }
        .gold-line {
          display: inline-block;
          width: 40px;
          height: 1px;
          background: #B8973A;
          vertical-align: middle;
          margin-right: 12px;
        }

        .nav-link {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.75rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #fff;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #B8973A; }

        .service-card {
          border: 1px solid rgba(27,42,63,0.12);
          padding: 2.5rem 2rem;
          background: #fff;
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .service-card:hover {
          box-shadow: 0 12px 40px rgba(27,42,63,0.10);
          transform: translateY(-4px);
        }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 3rem",
          zIndex: 50,
          background: "rgba(27,42,63,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(184,151,58,0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ color: "#B8973A", fontSize: "1.1rem" }}>✦</span>
          <span
            className="display"
            style={{
              color: "#fff",
              fontSize: "1.1rem",
              fontWeight: 300,
              letterSpacing: "0.12em",
            }}
          >
            PRIME CARE <span style={{ color: "#B8973A" }}>RELOCATION</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: "2.5rem" }}>
          <a href="#services" className="nav-link">Services</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
          paddingBottom: "8rem",
          paddingLeft: "4rem",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, #1B2A3F 0%, #243650 50%, #1a3050 100%)",
          }}
        />

        {/* Decorative gold lines */}
        <div
          style={{
            position: "absolute",
            top: "18%",
            right: "8%",
            width: "1px",
            height: "200px",
            background: "linear-gradient(to bottom, transparent, #B8973A, transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "35%",
            right: "12%",
            width: "60px",
            height: "1px",
            background: "#B8973A",
            opacity: 0.5,
          }}
        />
        <img
          src="/photos/pcr.PNG"
          alt="Prime Care Relocation"
          style={{
            position: "absolute",
            right: "5%",
            top: "20%",
            height: "55vh",
            objectFit: "cover",
            opacity: 0.92,
            borderRadius: "6px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
          }}
        />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          style={{ position: "relative", maxWidth: "750px" }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#B8973A",
              marginBottom: "1.5rem",
            }}
          >
            <span className="gold-line" />
            Premium Moving Services
          </p>

          <h1
            className="display"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "#fff",
              marginBottom: "2rem",
            }}
          >
            Your Home,<br />
            <em style={{ color: "#B8973A" }}>Handled</em> with Care.
          </h1>

          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.72)",
              maxWidth: "460px",
              marginBottom: "3rem",
            }}
          >
            Prime Care Relocation delivers a seamless, concierge-level moving
            experience for clients who expect more than standard service.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="#contact"
              style={{
                padding: "0.85rem 2.2rem",
                background: "#B8973A",
                color: "#fff",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              Request a Quote
            </a>
            <a
              href="#services"
              style={{
                padding: "0.85rem 2.2rem",
                border: "1px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Our Services
            </a>
          </div>
        </motion.div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ padding: "8rem 4rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.68rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#B8973A",
              marginBottom: "1rem",
            }}
          >
            <span className="gold-line" />
            What We Offer
          </p>

          <h2
            className="display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 300,
              marginBottom: "4rem",
            }}
          >
            Moving Services, <em>Elevated</em>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="gold" style={{ fontSize: "1.4rem", marginBottom: "1.25rem" }}>
                {s.icon}
              </div>

              <h3
                className="display"
                style={{ fontSize: "1.3rem", fontWeight: 400, marginBottom: "0.75rem" }}
              >
                {s.title}
              </h3>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.88rem",
                  lineHeight: 1.75,
                  color: "#4a5568",
                }}
              >
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <Contact />
    {/* ─── FOOTER ─── */}
    <footer
      style={{
        background: "#1B2A3F",
        color: "rgba(255,255,255,0.75)",
        padding: "3rem 4rem",
        marginTop: "6rem",
        borderTop: "1px solid rgba(184,151,58,0.25)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "3rem",
        }}
      >
        {/* LEFT SIDE — COMPANY INFO */}
        <div style={{ flex: "1 1 300px" }}>
          <h3
            className="display"
            style={{
              fontSize: "1.4rem",
              fontWeight: 300,
              marginBottom: "1rem",
              color: "#fff",
            }}
          >
            PRIME CARE <span style={{ color: "#B8973A" }}>RELOCATION</span>
          </h3>

          <p style={{ marginBottom: "0.5rem" }}>
            41 Mechanics St, Windsor, CT 06095
          </p>

          <p style={{ marginBottom: "2rem" }}>
            Owned by M and L Holdings
          </p>

          <p style={{ fontSize: "0.75rem", opacity: 0.6 }}>
            © {new Date().getFullYear()} Prime Care Relocation. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE — EXEC CONTACTS */}
        <div style={{ flex: "1 1 300px" }}>
          <h4
            className="display"
            style={{
              fontSize: "1.2rem",
              fontWeight: 300,
              marginBottom: "1rem",
              color: "#B8973A",
            }}
          >
            Executive Contacts
          </h4>

          {/* COO */}
          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ fontWeight: 600, color: "#fff" }}>Kahmar Manson — COO</p>
            <p>Work: (860) 368-0718</p>
            <p>Email: KahmarManson@PrimeCareRelocations.com</p>
          </div>

          {/* CFO */}
          <div>
            <p style={{ fontWeight: 600, color: "#fff" }}>Ethan Lavalley — CFO</p>
            <p>Personal: (860) 560-6184</p>
            <p>Email: EthanLavalley@PrimeCareRelocations.com</p>
          </div>
        </div>
      </div>
    </footer>

  </div>
  );
}
