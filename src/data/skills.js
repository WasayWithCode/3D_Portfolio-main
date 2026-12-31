/* ════════════════════════════════════════════════════════════════════════════════
   Skills — centralised skill data, organised by category.
   Currently learning technologies are kept separate and are NOT presented
   as professional expertise.
═════════════════════════════════════════════════════════════════════════════════ */

export const skillCategories = [
  {
    category: "Frontend Development",
    items: [
      "HTML5", "CSS3", "JavaScript", "React.js", "Next.js",
      "Bootstrap", "Tailwind CSS", "jQuery",
    ],
  },
  {
    category: "Backend Development",
    items: [
      "Node.js", "Express.js", "PHP", "Laravel", "REST APIs",
    ],
  },
  {
    category: "Database",
    items: ["MySQL", "MongoDB"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS EC2", "Ubuntu Linux", "Docker", "Docker Compose",
      "Nginx", "GitHub Actions", "CI/CD", "Domain Management",
      "DNS", "SSL",
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      "Git", "GitHub", "VS Code", "Vercel", "WordPress",
      "Figma", "Postman", "Vite", "Three.js", "React Three Fiber",
      "Shopify",
    ],
  },
  {
    category: "Additional Knowledge",
    items: [
      "JSON", "XML", "Responsive Web Design", "UI/UX Design",
    ],
  },
];

export const currentlyLearning = {
  title: "Currently Learning & Exploring",
  note:
    "I am actively exploring these technologies. They are not yet part of my professional " +
    "expertise, but I am building hands-on experience with them.",
  items: [
    "Kubernetes",
    "Terraform",
    "Cloud Infrastructure",
    "Server Monitoring",
  ],
};

export default { skillCategories, currentlyLearning };