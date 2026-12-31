import { motion } from "framer-motion";
import { currentlyLearning } from "../data/skills";

const E = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.48, ease: E, delay },
});

const CurrentlyLearningSection = () => (
  <section id="currently-learning" style={{ padding: "80px 0" }}>
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,5vw,72px)" }}>

      <motion.div {...fadeUp(0)} style={{ marginBottom: 48 }}>
        <span className="section-label">Currently Learning</span>
        <h2 style={{ fontFamily: "'Inter',system-ui", fontSize: "clamp(28px,4vw,48px)",
                     fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", margin: 0 }}>
          Learning &amp; Exploration
        </h2>
        <div style={{ width: 32, height: 3, background: "var(--accent)", borderRadius: 2, marginTop: 10 }} />
      </motion.div>

      <motion.p
        variants={fadeUp(0.04)}
        style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.8,
                 color: "var(--text-sub)", maxWidth: 700, margin: "0 0 32px" }}
      >
        {currentlyLearning.note}
      </motion.p>

      <div style={{
        display: "flex", flexWrap: "wrap", gap: 10,
      }}>
        {currentlyLearning.items.map((item, i) => (
          <motion.div key={item} {...fadeUp(i * 0.05)}>
            <span style={{
              display: "inline-flex", alignItems: "center",
              padding: "8px 16px", borderRadius: 10,
              background: "rgba(99,102,241,0.06)",
              border: "1px solid rgba(99,102,241,0.18)",
              color: "var(--text-muted)",
              fontFamily: "system-ui,sans-serif",
              fontSize: 13, fontWeight: 500,
            }}>
              {item}
            </span>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default CurrentlyLearningSection;