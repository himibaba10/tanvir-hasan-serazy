export const profile = {
  firstName: "Tanvir Hasan",
  lastName: "Serazy",
  fullName: "Tanvir Hasan Serazy",
  role: "Front-end Engineer",
  location: "Mirpur, Dhaka, Bangladesh",
  email: "thserazy@gmail.com",
  resume: "/resume/Tanvir-Hasan-Serazy-Resume.pdf",
  tagline:
    "Front-end Engineer. Problem Solver. Experience Builder. Real-world products with React, Next.js & TypeScript.",
  bio: "I design and build responsive, scalable, real-time web applications with JavaScript — with a soft spot for user-centered design and performance optimization.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", short: "GH", href: "https://github.com/Tanvir-Hasan-Serazy" },
  { label: "LinkedIn", short: "LI", href: "https://www.linkedin.com/in/tanvir-hasan-serazy-592bbb209/" },
  { label: "Telegram", short: "TG", href: "https://t.me/Serazy069" },
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/tanvirserazy/" },
];

export const selectedWork = [
  { name: "Halal Fly", year: "’26", image: "/images/projects/halal-fly1.webp", alt: "Halal Fly tour booking website" },
  { name: "Skitto", year: "’25", image: "/images/projects/skitto2.webp", alt: "Skitto telecom web app" },
  { name: "Sundarban", year: "’25", image: "/images/projects/sundarban2.webp", alt: "Sundarban Courier Service website" },
];

export const aboutFacts = [
  { label: "Now", value: "Jr Front-End Developer, Halal-fly" },
  { label: "Before", value: "Front-End Intern, Mir Info Systems" },
  { label: "Studied", value: "BSc CSE, BUBT · 2024" },
  { label: "Based in", value: "Mirpur, Dhaka, Bangladesh" },
];

export const aboutCards = [
  { title: "My Identity", text: "Front-end Engineer. Problem Solver. Experience Builder.", icon: "identity" },
  { title: "What I Build", text: "Real-world products powered by React, Next.js & TypeScript.", icon: "code" },
  { title: "What I Care About", text: "Performance. Accessibility. User Experience.", icon: "gauge" },
  { title: "Current Focus", text: "Crafting scalable web apps and digital experiences.", icon: "target" },
] as const;

export const skillGroups = [
  {
    title: "Languages",
    blurb: "The core I think in every day.",
    skills: ["JavaScript", "TypeScript", "Python", "C/C++"],
  },
  {
    title: "Frontend",
    blurb: "Interfaces that are fast, responsive and accessible.",
    skills: ["React", "Next.js", "Tailwind CSS", "SCSS", "Framer Motion", "ShadCN", "Material UI", "Chakra UI"],
  },
  {
    title: "Backend & Data",
    blurb: "Wiring the UI to real data and APIs.",
    skills: ["Node.js", "Express.js", "GraphQL", "REST APIs", "MongoDB", "PostgreSQL", "MySQL", "Prisma"],
  },
  {
    title: "Tools & Platforms",
    blurb: "How the work gets designed, shipped and tested.",
    skills: ["Git", "GitHub", "GitLab", "Vercel", "Postman", "Figma", "Linux", "reCAPTCHA"],
  },
];

export const experience = [
  {
    role: "Jr Front-End Developer",
    company: "Halal-fly",
    period: "Aug 2025 — Present",
    points: [
      "Built a responsive tour booking website for Hajj, Umrah and Saudi tour packages with Next.js, React, Tailwind CSS and Framer Motion.",
      "Used SSR and SSG in Next.js plus caching strategies to speed up pages, improve SEO and cut unnecessary API calls.",
      "Reached high Google Lighthouse scores across performance, SEO and accessibility.",
      "Built and maintains an internal dashboard (Next.js, ShadCN UI, Axios) to manage tour packages, content and site updates.",
      "Improved accessibility with ARIA labels, semantic HTML and keyboard-friendly navigation.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "ShadCN", "Axios"],
  },
  {
    role: "Front-End Developer Intern",
    company: "Mir Info Systems",
    period: "Feb 2025 — Jul 2025",
    points: [
      "Contributed to client-facing applications with React and Next.js, improving performance and user experience.",
      "Translated Figma wireframes into responsive UI components with designers.",
      "Integrated REST and GraphQL APIs with the backend team.",
      "Refactored legacy code into modern, reusable components and joined code reviews and Agile stand-ups.",
    ],
    stack: ["React", "Next.js", "GraphQL", "REST", "Figma"],
  },
];

export const education = {
  degree: "BSc in Computer Science and Engineering",
  school: "Bangladesh University of Business and Technology (BUBT)",
  year: "Graduated July 2024",
};

export const projects = [
  {
    name: "Halal-fly.de",
    kind: "Tour & package booking website",
    year: "2025 — 26",
    image: "/images/projects/halal-fly1.webp",
    alt: "Halal-fly.de tour booking website home page",
    summary:
      "A multi-page booking site showcasing Hajj, Umrah and Saudi tour packages, with dedicated package pages for pricing, hotels and rooms.",
    points: ["Package pages to compare pricing, hotels and rooms", "Direct WhatsApp inquiries to cut booking friction", "Smooth Framer Motion animations, mobile-first"],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Shadcn", "Axios"],
  },
  {
    name: "NexM Dashboard",
    kind: "Internal management dashboard",
    year: "2026",
    image: "/images/projects/nexm.webp",
    alt: "NexM internal management dashboard",
    summary:
      "The internal dashboard behind Halal-fly, used by the team to manage tour packages, content and website updates.",
    points: ["Manage packages, content and site updates in one place", "Reusable components for a consistent, scalable UI", "API-driven pricing and gallery content"],
    stack: ["Next.js", "React", "ShadCN UI", "Tailwind CSS", "Axios"],
  },
  {
    name: "Skitto",
    kind: "Telecom platform · client project",
    year: "2025",
    image: "/images/projects/skitto1.webp",
    alt: "Skitto telecom web app",
    summary:
      "A modern, intuitive interface for Skitto’s telecom platform where users browse and buy mobile offers.",
    points: ["Reusable components to showcase and purchase offers", "Animated transitions and mobile-responsive layouts", "Iterated on usability-testing feedback"],
    stack: ["Next.js", "Chakra UI", "JavaScript", "Framer Motion", "Axios"],
  },
  {
    name: "Sundarban Courier",
    kind: "Courier service · client project",
    year: "2025",
    image: "/images/projects/sundarban1.webp",
    alt: "Sundarban Courier Service website",
    summary:
      "Real-time parcel tracking, cost calculators and a branch-finder map for one of Bangladesh’s courier services.",
    points: ["Real-time parcel tracking over GraphQL", "Interactive cost calculator and Mapbox branch search", "Secure Contact Us with React Hook Form + reCAPTCHA"],
    stack: ["Next.js", "Tailwind CSS", "GraphQL", "Material UI", "Mapbox"],
  },
];
