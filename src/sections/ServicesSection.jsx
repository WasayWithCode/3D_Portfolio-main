import { motion } from "framer-motion";
import { profile } from "../data/profile";

const E = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.48, ease: E, delay },
});

const ServicesSection = () => (
  <section id="services" style={{ padding: "80px 0" }}>
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,5vw,72px)" }}>

      <motion.div {...fadeUp(0)} style={{ marginBottom: 48, textAlign: "center" }}>
        <span className="section-label">Services</span>
        <h2 style={{ fontFamily: "'Inter',system-ui", fontSize: "clamp(28px,4vw,48px)",
                     fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", margin: 0 }}>
          What I Offer
        </h2>
        <div style={{ width: 32, height: 3, background: "var(--accent)", borderRadius: 2, margin: "10px auto 0" }} />
        <motion.p
          variants={fadeUp(0.04)}
          style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.8,
                   color: "var(--text-sub)", maxWidth: 600, margin: "24px auto 0" }}
        >
          From frontend interfaces to backend infrastructure and production deployment —
          here is how I can help with your next project.
        </motion.p>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
        gap: 20,
      }}>
        {profile.services.map((service, i) => (
          <motion.div key={service.title} {...fadeUp(i * 0.06)}>
            <div style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "26px 24px",
              height: "100%",
              transition: "border-color 0.2s, box-shadow 0.2s",
              display: "flex", flexDirection: "column",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--border-acc)";
                e.currentTarget.style.boxShadow = "0 12px 40px var(--shadow)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <h3 style={{ fontFamily: "'Inter',system-ui", fontSize: 17, fontWeight: 700,
                           color: "var(--text)", letterSpacing: "-0.01em", margin: "0 0 12px" }}>
                {service.title}
              </h3>
              <p style={{ fontFamily: "system-ui,sans-serif", fontSize: 13.5, lineHeight: 1.7,
                           color: "var(--text-sub)", margin: "0 0 20px", flex: 1 }}>
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default ServicesSection;