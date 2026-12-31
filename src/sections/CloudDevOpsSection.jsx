import { motion } from "framer-motion";
import { profile } from "../data/profile";

const E = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.48, ease: E, delay },
});

const cloudDevOpsItems = [
  "AWS EC2",
  "Ubuntu Linux",
  "Docker",
  "Docker Compose",
  "Nginx",
  "GitHub Actions",
  "CI/CD",
  "Domain Management",
  "DNS",
  "SSL",
];

const CloudDevOpsSection = () => (
  <section id="cloud-devops" style={{ padding: "80px 0" }}>
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,5vw,72px)" }}>

      <motion.div {...fadeUp(0)} style={{ marginBottom: 48 }}>
        <span className="section-label">Cloud &amp; DevOps</span>
        <h2 style={{ fontFamily: "'Inter',system-ui", fontSize: "clamp(28px,4vw,48px)",
                     fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", margin: 0 }}>
          Deployment &amp; Infrastructure
        </h2>
        <div style={{ width: 32, height: 3, background: "var(--accent)", borderRadius: 2, marginTop: 10 }} />
      </motion.div>

      <motion.p
        variants={fadeUp(0.04)}
        style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.8,
                 color: "var(--text-sub)", maxWidth: 700, margin: "0 0 36px" }}
      >
        I deploy and manage applications on Ubuntu Linux VPS instances and AWS EC2,
        containerise with Docker and Docker Compose, configure Nginx as a reverse proxy,
        and automate delivery with GitHub Actions CI/CD. I also handle domain management,
        DNS configuration and SSL provisioning so every project is production-ready.
      </motion.p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
        gap: 14,
      }}>
        {cloudDevOpsItems.map((item, i) => (
          <motion.div key={item} {...fadeUp(i * 0.03)}>
            <div style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "18px 20px",
              transition: "border-color 0.2s, transform 0.2s",
              display: "flex", alignItems: "center", gap: 10,
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-acc)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <span style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--accent)", fontWeight: 700, fontSize: 11,
              }}>
                {item.charAt(0)}
              </span>
              <span style={{ fontFamily: "system-ui,sans-serif", fontSize: 13, color: "var(--text-sub)" }}>
                {item}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default CloudDevOpsSection;