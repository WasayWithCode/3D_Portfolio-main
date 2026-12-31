import {
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  threejs,
  docker,
  shopify,
  github,
} from "../assets";

import { projects } from "../data/projects";

export const navLinks = [
  { id: "about",    title: "About"    },
  { id: "skills",   title: "Skills"   },
  { id: "projects", title: "Projects" },
  { id: "contact",  title: "Contact"  },
];

export const services = [
  { title: "Frontend Web Development",    icon: web     },
  { title: "Backend Development",         icon: nodejs  },
  { title: "Full Stack Web Applications", icon: reactjs },
  { title: "Responsive Website Dev",      icon: tailwind},
  { title: "Database Integration",        icon: mongodb },
  { title: "Docker & VPS Deployment",     icon: docker  },
  { title: "Deployment & Configuration",  icon: github  },
];

export const technologies = [
  { name: "HTML5",        icon: html        },
  { name: "CSS3",         icon: css         },
  { name: "JavaScript",   icon: javascript  },
  { name: "React.js",     icon: reactjs     },
  { name: "Next.js",      icon: reactjs     },
  { name: "Bootstrap",    icon: css         },
  { name: "Tailwind CSS", icon: tailwind    },
  { name: "jQuery",       icon: javascript  },
  { name: "Node.js",      icon: nodejs      },
  { name: "Express.js",   icon: nodejs      },
  { name: "PHP",          icon: backend     },
  { name: "Laravel",      icon: backend     },
  { name: "REST APIs",    icon: nodejs      },
  { name: "MySQL",        icon: mongodb     },
  { name: "MongoDB",      icon: mongodb     },
  { name: "AWS EC2",      icon: backend     },
  { name: "Ubuntu Linux", icon: backend     },
  { name: "Docker",       icon: docker      },
  { name: "Docker Compose", icon: docker    },
  { name: "Nginx",        icon: backend     },
  { name: "GitHub Actions", icon: github    },
  { name: "CI/CD",        icon: github      },
  { name: "Domain Management", icon: web    },
  { name: "DNS",          icon: web         },
  { name: "SSL",          icon: web         },
  { name: "Git",          icon: git         },
  { name: "GitHub",       icon: github      },
  { name: "VS Code",      icon: creator     },
  { name: "Vercel",       icon: web         },
  { name: "WordPress",    icon: backend     },
  { name: "Figma",        icon: figma       },
  { name: "Postman",      icon: creator     },
  { name: "Vite",         icon: reactjs     },
  { name: "Three.js",     icon: threejs     },
  { name: "React Three Fiber", icon: threejs},
  { name: "Shopify",      icon: shopify     },
  { name: "JSON",         icon: javascript  },
  { name: "XML",          icon: javascript  },
  { name: "Responsive Web Design", icon: css },
  { name: "UI/UX Design",     icon: figma   },
];

export const experiences = [
  {
    title: "Diploma in Software Development",
    company_name: "Aptech",
    icon: backend,
    iconBg: "#16161e",
    date: "In Progress",
    points: [
      "Pursuing a professional diploma focused on software development fundamentals and practices.",
      "Studying modern programming languages, web technologies, and development workflows.",
      "Building hands-on projects to apply theoretical knowledge in real-world scenarios.",
      "Gaining structured training in problem-solving, debugging, and software engineering principles.",
    ],
  },
  {
    title: "Intermediate",
    company_name: "CMS College, Karachi",
    icon: creator,
    iconBg: "#111118",
    date: "Karachi, Pakistan",
    points: [
      "Completed intermediate-level education providing a strong academic foundation.",
      "Developed analytical thinking and communication skills applicable to technical roles.",
    ],
  },
];

export const testimonials = [];

export { projects };

export default { services, technologies, experiences, testimonials, projects };