import { motion } from "framer-motion";
import { profile } from "../data/profile";

const E = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.48, ease: E, delay },
});

const AboutSection = () => {
  const { about, location, github, linkedin, email } = profile;

  return (
    <section id="about" style={{ padding: "80px 0" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,5vw,72px)" }}>

        {/* Heading */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: 48 }}>
          <span className="section-label">About me</span>
          <h2 style={{ fontFamily: "'Inter',system-ui", fontSize: "clamp(28px,4vw,48px)",
                       fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", margin: 0 }}>
            Who I Am
          </h2>
        </motion.div>

        {/* Intro paragraph */}
        <motion.p
          variants={fadeUp(0.04)}
          style={{ fontFamily: "system-ui,sans-serif", fontSize: 15, lineHeight: 1.8,
                   color: "var(--text-sub)", maxWidth: 700, margin: "0 0 48px" }}
        >
          {about.intro}
        </motion.p>

        {/* Two-col: bio focus + quick facts */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,460px),1fr))",
                      gap: 20, marginBottom: 48 }}>
          <motion.div {...fadeUp(0.06)}>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)",
                          borderRadius: 16, padding: "28px 30px", height: "100%" }}>
              <span className="section-label">What I do</span>
              <h3 style={{ fontFamily: "'Inter',system-ui", fontSize: 20, fontWeight: 800,
                           color: "var(--text)", letterSpacing: "-0.02em", margin: "0 0 16px" }}>
                Full Stack Development
              </h3>
              <p style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.78,
                           color: "var(--text-sub)", margin: "0 0 16px" }}>
                {about.cloudFocus.split(".")[0]}. I build responsive applications with
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>React.js</span>,
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>Tailwind CSS</span>,
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>Node.js</span>,
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>Express.js</span>,
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>PHP</span> and
                <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>Laravel</span>,
                integrating <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>MySQL</span>
                and <span style={{ color: "var(--text-accent)", fontWeight: 500 }}>MongoDB</span>
                databases.
              </p>
              <p style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.78,
                           color: "var(--text-sub)", margin: 0 }}>
                I also handle the full deployment lifecycle — Docker containers, Ubuntu VPS and
                AWS EC2 instances, Nginx configuration, GitHub Actions CI/CD, domain management,
                DNS and SSL — so every project is live, secure and production-ready.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)",
                          borderRadius: 16, padding: "28px 30px", height: "100%" }}>
              <span className="section-label">At a Glance</span>
              <h3 style={{ fontFamily: "'Inter',system-ui", fontSize: 20, fontWeight: 800,
                           color: "var(--text)", letterSpacing: "-0.02em", margin: "0 0 20px" }}>
                Quick Facts
              </h3>
              {[
                { k: "Name", v: profile.name },
                { k: "Role", v: profile.title },
                { k: "Location", v: location },
                { k: "Availability", v: profile.availability },
                { k: "Email", v: email, href: `mailto:${email}` },
                { k: "GitHub", v: "WasayWithCode", href: github, ext: true },
                { k: "LinkedIn", v: "abdulwasay-frontend", href: linkedin, ext: true },
                { k: "Portfolio", v: profile.portfolio, href: profile.portfolio, ext: true },
              ].map(({ k, v, href, ext }) => (
                <div key={k} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "baseline" }}>
                  <span style={{ minWidth: 100, fontFamily: "'Inter',system-ui", fontSize: 10,
                                 fontWeight: 700, color: "var(--accent)", letterSpacing: "0.1em",
                                 textTransform: "uppercase", flexShrink: 0 }}>
                    {k}
                  </span>
                  {href ? (
                    <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}
                       style={{ fontFamily: "system-ui,sans-serif", fontSize: 13.5,
                                color: "var(--accent-light)", textDecoration: "none", wordBreak: "break-all",
                                transition: "color 0.18s" }}
                       onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
                       onMouseLeave={e => e.currentTarget.style.color = "var(--accent-light)"}
                    >{v}</a>
                  ) : (
                    <span style={{ fontFamily: "system-ui,sans-serif", fontSize: 13.5, color: "var(--text-sub)" }}>{v}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Professional focus */}
        <motion.div {...fadeUp(0.04)} style={{ marginBottom: 48 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)",
                        borderRadius: 16, padding: "28px 30px" }}>
            <span className="section-label">Professional focus</span>
            <h3 style={{ fontFamily: "'Inter',system-ui", fontSize: 20, fontWeight: 800,
                         color: "var(--text)", letterSpacing: "-0.02em", margin: "0 0 16px" }}>
              Building and Deploying Modern Web Applications
            </h3>
            <p style={{ fontFamily: "system-ui,sans-serif", fontSize: 14, lineHeight: 1.78,
                         color: "var(--text-sub)", margin: 0 }}>
              {about.interest}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;