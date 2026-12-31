export const skills = [
  "Next.js", "React", "React Native", "Expo", "TypeScript", "Flutter", "Dart", "JavaScript",
  "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Firebase",
  "Prisma ORM", "Gemini AI", "Zod", "MySQL", "REST APIs", "Git", "Responsive Design",
];

export const skillGroups = [
  { title: "Mobile & frontend", items: ["Next.js", "React.js", "React Native", "Expo", "Flutter", "Dart", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend, AI & data", items: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "Firebase", "Prisma ORM", "Gemini AI", "Zod", "REST APIs", "MySQL"] },
  { title: "Architecture & practice", items: ["Role-Based Access Control", "Row-Level Security", "Responsive Web Design", "Git & GitHub", "Vercel", "Testing & QA"] },
];

export const projects = [
  {
    title: "NxtStep",
    type: "AI career roadmap & productivity platform",
    shortDescription: "Cross-platform Next.js & Expo app turning career goals into AI roadmaps, focus sessions, and daily synced steps.",
    description: "A full-stack monorepo platform pairing a Next.js web workspace and Expo React Native Android app with Gemini AI roadmap planning, focus timers, and real-time Supabase sync.",
    tech: ["Next.js", "React Native (Expo)", "TypeScript", "Supabase", "PostgreSQL", "Gemini AI"],
    features: [
      "Structured Gemini AI roadmap generator with phase review, subtask tracking, difficulty-weighted XP, and adaptive schedule re-balancing",
      "Goal-aware AI Mentor with one-click task creation and persistent Postgres RPC rate limiting",
      "Built-in Pomodoro focus timer, Bento progress analytics, mobile daily reminders, and EAS OTA updates",
    ],
    liveUrl: "https://nxtstep-web.vercel.app/",
    repoUrl: "https://github.com/vishnuvardhanreddyvontedd/nxtstep",
    color: "gold",
  },
  {
    title: "Campout",
    type: "Outdoor booking platform",
    shortDescription: "A complete mobile booking journey from campsite discovery to verified QR check-in.",
    description: "A cross-platform outdoor booking experience designed to make discovering and reserving campsites effortless.",
    tech: ["Flutter", "Firebase", "Supabase", "Maps API"],
    features: ["End-to-end auth, onboarding, search, booking, and QR ticket flows", "Conflict-safe slot locking with Firestore transactions", "Location-aware discovery and navigation through Maps API"],
    color: "blue",
  },
  {
    title: "GateFlow",
    type: "Multi-tenant visitor platform",
    shortDescription: "Role-aware visitor management and smart gate passes for complex organizations.",
    description: "A flexible visitor and gate-pass system for colleges, hospitals, offices, and hotels.",
    tech: ["Next.js", "Prisma", "Supabase", "PostgreSQL"],
    features: ["Dynamic role-based interfaces for Admin, Staff, Student, and Security", "SHA-256 session tokens and organization-scoped signup", "Real-time staff approvals, smart passes, and complete pass history"],
    color: "red",
  },
  {
    title: "College Management",
    type: "Data & analytics system",
    shortDescription: "A full-stack college operations system backed by normalized data and clear analytics.",
    description: "An academic management application connecting everyday CRUD workflows with decision-ready reporting.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL", "Python", "Power BI"],
    features: ["Normalized relational MySQL schema", "CRUD operations through SQL and Python", "Power BI dashboards for institutional analytics"],
    color: "green",
  },
];
