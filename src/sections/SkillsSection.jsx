import { motion } from "framer-motion";
import { BallCanvas } from "../components/canvas";
import { skillCategories } from "../data/skills";

import {
  html, css, javascript, reactjs, tailwind, nodejs, mongodb,
  git, figma, threejs, docker, backend, creator, web, github,
} from "../assets";

/* Map skill names to imported asset icons for the 3D ball canvas */
const techIconMap = {
  "HTML5": html,
  "CSS3": css,
  "JavaScript": javascript,
  "React.js": reactjs,
  "Next.js": reactjs,
  "Bootstrap": css,
  "Tailwind CSS": tailwind,
  "jQuery": javascript,
  "Node.js": nodejs,
  "Express.js": nodejs,
  "PHP": backend,
  "Laravel": backend,
  "REST APIs": nodejs,
  "MySQL": mongodb,
  "MongoDB": mongodb,
  "AWS EC2": backend,
  "Ubuntu Linux": backend,
  "Docker": docker,
  "Docker Compose": docker,
  "Nginx": backend,
  "GitHub Actions": github,
  "CI/CD": github,
  "Domain Management": web,
  "DNS": web,
  "SSL": web,
  "Git": git,
  "GitHub": github,
  "VS Code": creator,
  "Vercel": web,
  "WordPress": backend,
  "Figma": figma,
  "Postman": creator,
  "Vite": reactjs,
  "Three.js": threejs,
  "React Three Fiber": threejs,
  "Shopify": web,
  "JSON": javascript,
  "XML": javascript,
  "Responsive Web Design": css,
  "UI/UX Design": figma,
};

const E = [0.22, 1, 0.36, 1];
const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: E, delay: d },
});

const SkillsSection = () => (
  <section id="skills" style={{ padding: "80px 0" }}>
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,5vw,72px)" }}>

      <motion.div {...fadeUp(0)} style={{ marginBottom: 48 }}>
        <span className="section-label">Technical Skills</span>
        <h2 style={{ fontFamily: "'Inter',system-ui", fontSize: "clamp(28px,4vw,48px)",
                     fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", margin: 0 }}>
          Tech Stack
        </h2>
      </motion.div>

      {/* Categorised skill badges with 3D icons */}
      {skillCategories.map((cat, ci) => (
        <motion.div key={cat.category} {...fadeUp(ci * 0.05)}>
          <div style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "24px 26px",
          }}>
            <p style={{ fontFamily: "'Inter',system-ui", fontSize: 11, fontWeight: 700,
                         color: "var(--accent)", letterSpacing: "0.1em", textTransform: "uppercase",
                         marginBottom: 14 }}>
              {cat.category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {cat.items.map((skill, si) => {
                const Icon = techIconMap[skill];
                return (
                  <motion.div key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, ease: E, delay: si * 0.02 }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    {Icon ? (
                      <div style={{ width: 52, height: 52 }}>
                        <BallCanvas icon={Icon} />
                      </div>
                    ) : (
                      <div style={{
                        width: 52, height: 52, borderRadius: 10,
                        background: "rgba(99,102,241,0.08)",
                        border: "1px solid rgba(99,102,241,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--accent)", fontWeight: 700, fontSize: 10,
                      }}>
                        {skill.charAt(0)}
                      </div>
                    )}
                    <span style={{ fontFamily: "system-ui,sans-serif", fontSize: 10.5,
                                     fontWeight: 500, color: "var(--text-muted)",
                                     textAlign: "center", lineHeight: 1.3 }}>
                      {skill}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      ))}

    </div>
  </section>
);

export default SkillsSection;