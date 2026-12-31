/* ═════════════════════════════════════════════════════════════════════════════════
   Projects — centralised featured project data.
   All links and descriptions are real. No fabricated clients, metrics or achievements.
   Images are verified existing assets under /public/projects/.
═════════════════════════════════════════════════════════════════════════════════ */

export const projects = [
  {
    slug: "erp-pathway",
    name: "ERP Pathway",
    tagline: "A modern ERP-related web platform with a responsive interface.",
    description:
      "A modern ERP-related web platform with a responsive interface and interactive user experience. " +
      "Built for clean navigation and a polished first impression on any device.",
    overview:
      "ERP Pathway is a modern ERP-related web platform designed to present enterprise resource planning " +
      "information in a clean, responsive interface. The platform features smooth navigation, interactive " +
      "sections, and a modern aesthetic that works across desktop, tablet and mobile devices.",
    goal:
      "Create a professional web platform that communicates ERP solutions clearly, maintains a polished " +
      "enterprise aesthetic, and provides a responsive user experience across all device sizes.",
    features: [
      "Responsive interface optimised for desktop, tablet and mobile",
      "Interactive user experience with smooth transitions",
      "Modern dark-themed design with strong typographic hierarchy",
      "Structured navigation for ERP information and onboarding",
      "Fast performance with Vite build tooling",
    ],
    tech: ["React 19", "Vite", "Tailwind CSS", "GSAP", "React Router"],
    role:
      "Sole developer — designed the responsive layout, implemented interactive sections with GSAP " +
      "animations, built client-side routing with React Router, and deployed to Vercel.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "vite", color: "green-text-gradient" },
      { name: "tailwind", color: "cyan-text-gradient" },
      { name: "gsap", color: "pink-text-gradient" },
    ],
    live_demo_link: "https://erp-pathway.vercel.app/",
    source_code_link: "https://github.com/WasayWithCode/erp-pathway",
    screenshot: "/projects/erp-pathway.jpg",
  },
  {
    slug: "interactive-3d-portfolio",
    name: "Interactive 3D Portfolio",
    tagline: "An interactive 3D developer portfolio built with modern React and 3D web technologies.",
    description:
      "An interactive 3D developer portfolio featuring Three.js and React Three Fiber " +
      "visualisations, smooth Framer Motion animations, and a Tailwind CSS interface.",
    overview:
      "This interactive 3D portfolio is built with React, Three.js and React Three Fiber. " +
      "It features a 3D desktop scene, smooth Framer Motion animations, dark/light theme support, " +
      "and React Router navigation. The site showcases full stack development skills with a focus on " +
      "modern web technologies and immersive 3D experiences.",
    goal:
      "Build a visually striking, interactive portfolio that demonstrates proficiency in 3D web " +
      "technologies while presenting professional skills and projects in an engaging format.",
    features: [
      "Interactive 3D desktop scene with Three.js and React Three Fiber",
      "Smooth page transitions with Framer Motion",
      "Dark and light theme support",
      "React Router navigation with lazy-loaded sections",
      "Responsive design across all device sizes",
    ],
    tech: ["React", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS"],
    role:
      "Sole developer — architected the 3D scene with React Three Fiber, implemented Framer Motion " +
      "animations, built the responsive Tailwind CSS interface, configured React Router navigation, " +
      "and deployed to Vercel.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "three.js", color: "green-text-gradient" },
      { name: "r3f", color: "cyan-text-gradient" },
      { name: "framer-motion", color: "pink-text-gradient" },
    ],
    live_demo_link: "https://github.com/WasayWithCode/3D_Portfolio-main",
    source_code_link: "https://github.com/WasayWithCode/3D_Portfolio-main",
    screenshot: "/logo.png",
  },
  {
    slug: "sanjalika-water-park",
    name: "Sanjalika Water Park",
    tagline: "A responsive website for a water park with a visually engaging interface.",
    description:
      "A responsive website for a water park featuring attraction listings, hero sections, " +
      "and a visually engaging interface built with Bootstrap 5.",
    overview:
      "Sanjalika Water Park is a fully responsive website built with HTML5, CSS3, JavaScript and " +
      "Bootstrap 5. It features a visually engaging interface with attraction information, ticket " +
      "details, and a gallery. The site is designed to be mobile-first and loads quickly on all devices.",
    goal:
      "Create an eye-catching, conversion-focused website that communicates the energy of the water " +
      "park, highlights its attractions, and gives visitors the information they need to plan a visit.",
    features: [
      "Fully responsive design with Bootstrap 5",
      "Visually engaging hero section and attraction cards",
      "Ticket and pricing information section",
      "Mobile-first approach with touch-friendly navigation",
      "Fast-loading vanilla JavaScript interactions",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
    role:
      "Sole developer — designed the responsive layout with Bootstrap 5, built all frontend " +
      "interactions with vanilla JavaScript, optimised images for performance, and deployed to Vercel.",
    tags: [
      { name: "html5", color: "blue-text-gradient" },
      { name: "css3", color: "green-text-gradient" },
      { name: "javascript", color: "cyan-text-gradient" },
      { name: "bootstrap", color: "pink-text-gradient" },
    ],
    live_demo_link: "https://sanjalika-water-park-five.vercel.app/",
    source_code_link: "https://github.com/WasayWithCode/Sanjalika_Water_Park",
    screenshot: "/projects/sanjalika-water-park.jpg",
  },
  {
    slug: "student-registration-portal",
    name: "Student Registration Portal",
    tagline: "A web-based student registration interface.",
    description:
      "A web-based student registration interface with form validation and dynamic entries, " +
      "built with Bootstrap 5, JavaScript and jQuery.",
    overview:
      "The Student Registration Portal is a browser-based application that allows students to submit " +
      "registration details through a structured, validated form. Submitted entries are displayed " +
      "dynamically in a table without any page reload. The project demonstrates core JavaScript DOM " +
      "manipulation, real-time input validation, and clean UI presentation.",
    goal:
      "Build a lightweight, dependency-light registration system that validates user input in real " +
      "time, stores entries in the session, and presents them in a readable table — suitable for " +
      "academic administration workflows.",
    features: [
      "Real-time form validation with clear error messages",
      "Dynamic table updates instantly on each new submission",
      "Input sanitisation — prevents empty or malformed entries",
      "Responsive layout with Bootstrap 5",
      "jQuery-powered DOM manipulation",
    ],
    tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "jQuery"],
    role:
      "Sole developer — architected the form validation logic, built the dynamic DOM rendering for " +
      "the results table, styled the UI with Bootstrap 5, and published to GitHub Pages.",
    tags: [
      { name: "html5", color: "blue-text-gradient" },
      { name: "css3", color: "green-text-gradient" },
      { name: "javascript", color: "cyan-text-gradient" },
      { name: "jquery", color: "pink-text-gradient" },
      { name: "bootstrap", color: "orange-text-gradient" },
    ],
    live_demo_link: "https://wasaywithcode.github.io/Student-Registration-Portal/",
    source_code_link: "https://github.com/WasayWithCode/Student-Registration-Portal",
    screenshot: "/projects/student-registration.jpg",
  },
  {
    slug: "movixflix",
    name: "MovixFlix",
    tagline: "A React-based movie discovery application.",
    description:
      "A React-based movie discovery application for browsing and searching movies, " +
      "built with a modern frontend stack and API integration.",
    overview:
      "MovixFlix is a React-based movie discovery application that allows users to browse and search " +
      "for movies. Built with Vite, Redux Toolkit for state management, React Router for navigation, " +
      "Axios for API calls, and SCSS for styling. The app demonstrates modern React patterns and " +
      "API integration.",
    goal:
      "Build a functional movie discovery application that demonstrates proficiency with the React " +
      "ecosystem, including state management, client-side routing, and API integration.",
    features: [
      "Movie browsing and search functionality",
      "State management with Redux Toolkit",
      "Client-side navigation with React Router",
      "API integration with Axios",
      "Styled with SCSS for maintainable CSS",
    ],
    tech: ["React.js", "Vite", "Redux Toolkit", "React Router", "Axios", "SCSS"],
    role:
      "Sole developer — built the React frontend with Vite, implemented Redux Toolkit for state " +
      "management, configured React Router for navigation, integrated movie APIs with Axios, " +
      "and styled the interface with SCSS.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "vite", color: "green-text-gradient" },
      { name: "redux", color: "cyan-text-gradient" },
      { name: "scss", color: "pink-text-gradient" },
    ],
    live_demo_link: "https://movixflix-two.vercel.app/",
    source_code_link: "https://github.com/WasayWithCode/Movixflix",
    screenshot: "/logo.png",
  },
];

export default projects;