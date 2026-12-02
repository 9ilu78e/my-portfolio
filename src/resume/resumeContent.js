/**
 * Resume content + design tokens.
 * Both the on-screen preview and the downloadable PDF are built from THIS file,
 * so they always show the same content in the same order with the same type scale.
 * (All sizes are in points. 1pt = 1/72in, which is what the PDF uses; the web preview uses CSS `pt` too.)
 */
import {
  certifications,
  education,
  experience,
  prettyUrl,
  profile,
  projects,
  skillGroups,
} from "../data/siteData";

export const theme = {
  page: { width: 595.28, height: 841.89 }, // A4
  margin: { top: 38, bottom: 42, x: 44 },
  color: {
    ink: "#111827",
    body: "#374151",
    muted: "#6B7280",
    rule: "#D1D5DB",
    accent: "#374151",
  },
  size: { name: 26, title: 11.5, heading: 10.5, entry: 9.9, body: 9.5, small: 8.4, contact: 8.4 },
  leading: 1.3,
};

export const contactLinks = [
  { text: profile.email, href: `mailto:${profile.email}` },
  { text: profile.phone, href: profile.phoneHref },
  { text: profile.location },
  { text: prettyUrl(profile.socials.portfolio), href: profile.socials.portfolio },
  { text: prettyUrl(profile.socials.github), href: profile.socials.github },
];

/** Which projects appear on the resume, in recruiter-friendly order (AI first) */
const PROJECT_ORDER = [
  "e-attendance",
  "whatsapp-bot",
  "libroseek",
  "nibras",
  "dunnistarr",
  "portfolio",
  "telegram-bot",
];

const resumeProjects = PROJECT_ORDER.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

const projectDetails = {
  "e-attendance":
    "Production attendance platform combining geofencing and facial recognition for employee verification. Built with a FastAPI and MongoDB backend and a Vue.js interface; deployed at e-attendance.com.ng.",
  "whatsapp-bot":
    "Accepts a reminder and scheduled time, stores it in SQLite, and uses APScheduler and webhooks to send the reminder automatically.",
  libroseek:
    "Web app for discovering, reading, and organizing books online. Integrates the Gemini API and is deployed on Vercel.",
  nibras:
    "Productivity app for task management and focus, with AI prayer reminders. Built with React, TypeScript, PostgreSQL, and Framer Motion; deployed on Vercel and in active development.",
  dunnistarr:
    "E-commerce storefront built with Next.js and TypeScript, emphasizing performance and a smooth shopping experience. Styled with Tailwind CSS, animated with Framer Motion, and deployed on Render.",
  portfolio:
    "Responsive portfolio with light and dark themes, Framer Motion animation, and an EmailJS-powered contact form. Deployed on Vercel.",
  "telegram-bot":
    "Python bot that echoes received messages to support messaging workflow tests, built with python-telegram-bot.",
};

export const resume = {
  name: profile.name,
  title: profile.title,
  summary:
    "Full-stack software developer and AI engineer focused on practical web applications, automation bots, and AI-powered systems. Computer Science student at Tai Solarin University (BSc, 2023–2027) with seven projects, including five live web apps across attendance, messaging automation, digital libraries, productivity, and e-commerce. Works across React, Next.js, Vue.js, Node.js, Express, FastAPI, Python, MongoDB, PostgreSQL, SQLite, PyTorch, and the Gemini API, with an emphasis on clear interfaces, performance, and maintainable solutions.",

  skills: skillGroups.map((g) => ({ label: g.title, value: g.items.join(", ") })),

  competencies: [
    {
      label: "Frontend",
      value: "Responsive interfaces for mobile, tablet, and desktop; reusable component-based UI; Framer Motion animation; optimized assets and user-focused flows.",
    },
    {
      label: "Backend",
      value: "REST API development; authentication and authorization; database design; server-side validation; scalable application structure.",
    },
    {
      label: "Performance",
      value: "Code splitting, lazy loading, image optimization, caching strategies, and bundle-size reduction.",
    },
    {
      label: "Security",
      value: "Input validation, secure authentication practices, environment-variable protection, and HTTPS deployment practices.",
    },
    {
      label: "SEO",
      value: "SEO-friendly page structure, metadata and Open Graph, mobile-first indexing, and page-speed fundamentals.",
    },
  ],

  projects: resumeProjects.map((p) => ({
    title: p.title,
    link: p.liveLink && !p.isBot ? { text: prettyUrl(p.liveLink), href: p.liveLink } : null,
    description: projectDetails[p.id] || p.description,
    stack: p.tools.join(", "),
  })),

  experience: experience.map((e) => ({
    heading: e.role,
    org: e.org,
    period: e.period,
    bullets: e.bullets,
  })),

  education: education.map((e) => ({ heading: e.title, org: e.org, period: e.period, note: e.note })),

  certifications: certifications.map((c) => ({ heading: c.title, org: c.org, period: c.period, note: c.note })),
};
