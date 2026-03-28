export const site = {
  name: "Rudresh",
  fullName: "Rudresh Shrirao",
  role: "Software Development Engineer",
  email: "rudresh.shrirao3040@gmail.com",
  phone: "+91 7447612926",
  phoneHref: "tel:+917447612926",
  linkedIn: "https://www.linkedin.com/in/rudresh-shrirao",
} as const;

export const hero = {
  greeting: "Hi, I'm Rudresh",
  lead: "A developer dedicated to crafting",
  emphasis: "Resilient",
  tail: "web products",
  sub:
    "React · Angular · TypeScript · Node.js — shipping dashboards and APIs for products used by millions.",
  ctaPrimary: "Start a thread",
  ctaSecondary: "LinkedIn →",
};

export const contactSection = {
  title: "Direct line",
  subtitle:
    "Tell me what you’re building, your timeline, and what “done” looks like — I’ll reply with next steps, not fluff.",
};

export const techCta = {
  headline: "Shipping something ambitious?",
  body: "If it needs crisp UI, solid APIs, and performance under load — I’m interested. Steal my email in one tap.",
  copyLabel: "Copy my email",
  copiedLabel: "Copied",
};

export const about = {
  bio: `Software Development Engineer at Jio Platforms with 3 years of experience building responsive, data-driven web applications for JioCinema (15M+ users during live IPL). I care about performance, clear UX, and maintainable systems.`,
  craft: "CODE IS CRAFT",
  pills: [
    "Design systems",
    "Redux Toolkit",
    "NestJS",
    "REST & JWT",
    "Web performance",
    "Agile delivery",
  ],
  timezone: {
    title: "Location & availability",
    body: "Based in Mumbai, India — open to remote collaboration worldwide.",
  },
};

export const techStack = {
  title: "Tech stack",
  description:
    "Languages, frameworks, and tools I use to build robust, scalable applications across the stack.",
  orbit: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "Tailwind",
    "Git",
  ],
};

export type Project = {
  title: string;
  tags: string[];
  summary: string;
  gradient: string;
  badge?: string;
  detailBullets: string[];
  /** Optional screenshot under /public — e.g. "/project-portfolio.png" */
  coverImage?: string;
  /** Public demo/repo — omit or null to show “coming soon” instead of a dead link */
  externalUrl?: string | null;
};

export const projects: Project[] = [
  {
    title: "Real-time Portfolio Analytics Dashboard",
    tags: ["React", "Next.js", "Chart.js", "Tailwind", "Node.js"],
    summary: "SSR, live charts, and a thin Node API — with XSS/CSRF-aware forms.",
    gradient: "from-cyan-500/30 via-violet-600/20 to-fuchsia-500/10",
    detailBullets: [
      "Built a portfolio analytics surface with Chart.js visualizations fed by a lightweight Node aggregation layer.",
      "Used Next.js SSR to improve first paint; custom hooks for fetching, caching, and client-side invalidation.",
      "Hardened inputs and API calls with XSS sanitization patterns and CSRF-oriented request hygiene.",
      "Structured the UI for fast iteration: composable cards, responsive grid, and theme-friendly Tailwind tokens.",
    ],
    coverImage: "/projects/portfolio-cover.jpg",
    externalUrl: null,
  },
  {
    title: "Smart Water Monitoring System",
    tags: ["Angular", "Node.js", "MySQL", "IoT", "RxJS"],
    summary: "SIH 2022 National Winner — real-time sensor streams, alerts, and usage tracking.",
    gradient: "from-amber-500/25 via-orange-600/15 to-rose-500/10",
    badge: "SIH 2022 National Winner",
    detailBullets: [
      "National-level Smart India Hackathon build: Angular dashboard + Node.js services for residential water telemetry.",
      "Streamed sensor readings with RxJS, persisted usage in MySQL, and automated threshold-based alerts.",
      "Designed operator flows for anomaly review and historical consumption — tuned for low-latency updates on site.",
      "Collaborated end-to-end from problem framing to demo — hardware integration handled within competition constraints.",
    ],
    coverImage: "/projects/water-cover.jpg",
    externalUrl: null,
  },
];

export const experience = [
  {
    range: "Oct 2023 – Present",
    title: "Software Development Engineer",
    company: "Jio Platforms Ltd.",
    location: "Mumbai",
    context: "Enterprise Billing & Operations — JioChargeIT",
    bullets: [
      "React dashboard for subscription lifecycles & billing for 15M+ JioCinema users.",
      "Route-based code splitting & lazy-loaded analytics; smaller bundles, faster loads.",
      "Tailwind-based internal UI library; Redux Toolkit cut redundant API calls ~20%.",
      "NestJS REST + JWT, error boundaries, real-time updates for critical workflows.",
      "Server-side pagination & rendering tuned for large datasets under concurrency.",
    ],
  },
  {
    range: "Apr 2023 – Jul 2023",
    title: "Software Engineer Intern",
    company: "Cognizant Technology Solutions",
    location: "Pune",
    context: "Enterprise web modules",
    bullets: [
      "React + TypeScript components wired to Node/Express REST APIs.",
      "Responsive layouts (Flexbox & Grid); Agile sprints, reviews, documentation.",
    ],
  },
];

export const education = {
  school: "University of Pune",
  degree: "B.E. — Electronics & Telecommunication",
  cgpa: "9.1",
};

export const spotlight = [
  "SIH 2022 — National Winner",
  "15M+ users — JioCinema-scale dashboards",
  "NestJS + JWT production integrations",
  "Bundle & runtime performance focus",
  "Redux Toolkit state architecture",
  "SIH 2022 — National Winner",
  "15M+ users — JioCinema-scale dashboards",
];
