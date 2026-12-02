/**
 * Single source of truth for the portfolio AND the resume.
 * Edit content here once; the website sections and the downloadable PDF both read from it.
 */
import { portfolioProfile } from "../bot/portfolioBot";

export const profile = {
  name: portfolioProfile.name,
  title: portfolioProfile.title,
  summary: portfolioProfile.summary,
  email: portfolioProfile.email,
  phone: "+234 905 645 3575",
  phoneHref: "tel:+2349056453575",
  whatsappLink: portfolioProfile.whatsappLink,
  location: "Lagos, Nigeria",
  photo: "/ajisafe.jpg",
  socials: portfolioProfile.socials,
};

/** Short display versions of URLs (used on the resume) */
export const prettyUrl = (url = "") =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

export const skillGroups = [
  {
    title: "AI & Machine Learning",
    items: ["Python", "PyTorch", "Machine Learning", "Facial Recognition", "Gemini API", "AI-powered automation"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vue.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "NestJS", "FastAPI", "REST API development", "Authentication & authorization", "Server-side validation", "Python"],
  },
  {
    title: "Databases & Data Tools",
    items: ["MongoDB", "PostgreSQL (basic)", "SQLite", "MySQL", "Redis", "Firebase / Firestore", "Supabase", "Prisma (ORM)"],
  },
  {
    title: "Automation & Bots",
    items: ["python-telegram-bot", "WhatsApp Bot APIs", "APScheduler", "Webhooks"],
  },
  {
    title: "Tools & Deployment",
    items: ["Git & GitHub", "Vercel", "Render", "DigitalOcean", "Docker (basic)", "Figma", "VS Code"],
  },
  {
    title: "Engineering Practices",
    items: ["Responsive design", "Component-based architecture", "Performance optimization", "Input validation", "Environment variable protection", "SEO fundamentals"],
  },
];

/** area: "ai" | "web" | "automation" drives the filter on the Projects section */
export const projects = [
  {
    id: "e-attendance",
    title: "E-Attendance System",
    area: "ai",
    category: "Enterprise",
    status: "Live",
    description:
      "Smart attendance system with geofencing and facial recognition technology for secure employee tracking.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767200844/ettendance_fivz5m.png",
    tools: ["FastAPI", "Python", "MongoDB", "Geofencing", "Face Recognition", "Vue.js"],
    liveLink: "https://e-attendance.com.ng/",
    githubLink: "https://github.com/Ajisafe123",
    featured: true,
  },
  {
    id: "libroseek",
    title: "LibroSeek",
    area: "ai",
    category: "Web App",
    status: "Live",
    description:
      "A digital library web app for discovering, reading, and organizing books online seamlessly.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1760486123/librookseek_thiprc.png",
    tools: ["HTML", "CSS", "Gemini API"],
    liveLink: "https://libro-seek.vercel.app",
    githubLink: "https://github.com/Ajisafe123",
  },
  {
    id: "whatsapp-bot",
    title: "WhatsApp Reminder Bot",
    area: "automation",
    category: "Automation",
    status: "Live",
    description:
      "A reminder WhatsApp bot: tell it what to remember and when, and it schedules and sends the reminder automatically.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767960249/Screenshot_2026-01-09_113627_nobisk.png",
    tools: ["Python", "APScheduler", "SQLite", "Webhooks"],
    liveLink: "https://wa.me/15551505439",
    githubLink: "https://github.com/Ajisafe123",
    isBot: true,
  },
  {
    id: "nibras",
    title: "Nibras Al-deen",
    area: "web",
    category: "Productivity",
    status: "In progress",
    description:
      "A productivity Islamic web app designed to help users manage tasks and stay focused with AI prayer reminders.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767960219/nibrass_xl9vll.png",
    tools: ["React.js", "TypeScript", "PostgreSQL", "Framer Motion"],
    liveLink: "https://nibrasudeen.vercel.app",
    githubLink: "https://github.com/Ajisafe123",
  },
  {
    id: "dunnistarr",
    title: "DunniStarr",
    area: "web",
    category: "E-commerce",
    status: "Live",
    description:
      "An e-commerce storefront built with Next.js and TypeScript, focused on performance, clean UI, and a smooth shopping experience.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767960231/DunniStroes_lmzaa0.png",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://dunnies-store.onrender.com/",
    githubLink: "https://github.com/Ajisafe123",
  },
  {
    id: "telegram-bot",
    title: "Telegram Echo Bot",
    area: "automation",
    category: "Automation",
    status: "Live",
    description:
      "A Telegram bot that replies with the exact message you send, useful for testing messaging workflows.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767960188/tele_vfacvk.png",
    tools: ["Python", "python-telegram-bot"],
    liveLink: "https://web.telegram.org/k/#@ibrahim_py_2026_bot",
    githubLink: "https://github.com/Ajisafe123",
    isBot: true,
  },
  {
    id: "portfolio",
    title: "This Portfolio",
    area: "web",
    category: "Portfolio",
    status: "Live",
    description:
      "A personal portfolio built with React, smooth motion and a light/dark theme to showcase my skills.",
    image: "https://res.cloudinary.com/dlvnjrqh6/image/upload/v1767960204/PORTFOLI_sywyfe.png",
    tools: ["React", "Framer Motion", "Tailwind CSS", "EmailJS"],
    liveLink: "https://ajisafe.vercel.app",
    githubLink: "https://github.com/Ajisafe123",
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    org: "TechCorp Inc.",
    period: "Jan 2023 – Present",
    bullets: [
      "Design and build interactive web application interfaces with React, TypeScript, and Tailwind CSS.",
      "Translate product requirements into responsive layouts and clear user flows across screen sizes.",
      "Refine interface usability and front-end performance with a focus on clean, consistent UI.",
    ],
  },
  {
    role: "Intern Developer",
    org: "CodeLabs",
    period: "Jan 2022 – May 2022",
    bullets: [
      "Supported the development of internal tools using JavaScript and Python.",
      "Worked with cross-functional teammates and gained experience with Agile development workflows.",
      "Applied programming fundamentals while contributing to ongoing internal-tool development.",
    ],
  },
];

export const education = [
  {
    title: "BSc in Computer Science",
    org: "Tai Solarin University",
    period: "2023 – 2027",
    note: "Software engineering, algorithms, databases and system design. Completed multiple full-stack projects.",
  },
  {
    title: "High School Diploma",
    org: "Solid Academy",
    period: "2013 – 2018",
    note: "Science and mathematics with a strong computing foundation. Took part in coding competitions and STEM clubs.",
  },
];

export const certifications = [
  {
    title: "Online Certification in React",
    org: "Udemy",
    period: "2021",
    note: "React, hooks, state management and modern front-end development practices.",
  },
];

export const aboutParagraphs = [
  "I'm a Computer Science student and full-stack developer who builds practical software: web apps people can use today, and AI features that do something useful, like face recognition for attendance or reminders that schedule themselves.",
  "My day-to-day stack is React, Node.js and Python, with PyTorch and the Gemini API when a project needs machine learning. I care about clean code, fast pages and interfaces that don't get in the way.",
  "Outside of client and personal projects I explore design trends, contribute to open source and help others learn web development.",
];

export const principles = [
  "Build with clarity, not complexity",
  "Performance and UI matter equally",
  "Automation saves time and money",
  "Every project should scale",
];

/** Facts shown in the hero, computed from the data above so they can't go stale */
export const heroFacts = [
  { value: String(projects.length), label: "projects built" },
  { value: String(projects.filter((p) => p.liveLink && !p.isBot).length), label: "live web apps" },
  { value: "2027", label: "BSc Computer Science" },
];
