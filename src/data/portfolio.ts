export interface Project {
  id: string;
  title: string;
  category: string;
  badge: string;
  date: string;
  tagline: string;
  image?: string;
  visualFallback?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  featured?: boolean;
  bullets: { lead: string; text: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  architecture?: {
    steps: { title: string; detail: string }[];
    tradeoffs: { title: string; detail: string }[];
  };
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  badge: string;
  bullets: string[];
}

export const PROFILE = {
  name: "Srijan Jha",
  initials: "S",
  roleShort: "DATA & FULL-STACK ENGINEER",
  status: "Incoming Data Engineer Intern - v4c.ai",
  headlinePrefix: "Data & full-stack engineer building ",
  headlineHighlight1: "reliable systems",
  headlineMiddle: " and ",
  headlineHighlight2: "production web apps",
  bio: "B.Tech Computer Science student at VIT Bhopal and Incoming Data Engineer Intern at v4c.ai. I like turning complex problems into simple, dependable software, from backend data workflows to full-stack web products.",
  email: "srijan1636@gmail.com",
  location: "New Delhi / Chennai, India",
  resumeUrl: "/Srijan_Jha_Resume.pdf",
  portrait: "/images/srijan.jpg",
  links: {
    github: "https://github.com/srijan1636",
    linkedin: "https://www.linkedin.com/in/srijan-jha-72b83b358",
    substack: "https://substack.com/@srijan1636",
  },
};

export const TECH_STACK = [
  {
    category: "Languages",
    items: ["Python", "SQL", "TypeScript", "C++"],
  },
  {
    category: "Data Engineering",
    items: ["Data Modeling", "ETL Pipelines", "Data Warehousing", "Pandas"],
  },
  {
    category: "Frontend",
    items: ["Next.js (App Router)", "React.js", "Tailwind CSS"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Prisma ORM", "NextAuth.js", "Zod", "REST APIs"],
  },
  {
    category: "Databases & Cloud",
    items: ["PostgreSQL (Neon)", "MongoDB", "AWS (EC2, S3, SES)", "Vercel"],
  },
  {
    category: "Systems & Testing",
    items: ["Vitest", "Git & GitHub", "System Design", "DSA"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "seedledger",
    title: "SeedLedger",
    category: "FinTech / Transactional Backend",
    badge: "DEPLOYED FLAGSHIP",
    date: "Dec 2026",
    tagline:
      "Creator revenue-share funding platform built on an immutable PostgreSQL double-entry ledger with milestone escrow and automated payout splits.",
    image: "/images/seedledger.jpg",
    featured: true,
    bullets: [
      {
        lead: "Zero Balance Drift:",
        text: "Engineered a PostgreSQL double-entry ledger in integer paise with ACID transactions and row-level locking, holding zero drift across 200 concurrent spend requests.",
      },
      {
        lead: "Idempotent Money Movement:",
        text: "Idempotent Money Movement: Built 16 API endpoints across 13 tables; money-moving requests carry idempotency keys so retries never double-charge, and row-level locking stops 20 concurrent backers from overfunding a campaign.",
      },
      {
        lead: "Escrow & Reconciliation:",
        text: "Implemented milestone-locked escrow, capped proportional payout splits, and a layered reconciliation engine with risk rules—verified by 119 Vitest tests across 16 files.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://seedledger.vercel.app",
    githubUrl: "https://github.com/srijan1636",
    architecture: {
      steps: [
        {
          title: "1. Idempotency Guard",
          detail:
            "Incoming funding/spend requests are validated with Zod and deduplicated via unique idempotency keys.",
        },
        {
          title: "2. Row-Level Locking",
          detail:
            "PostgreSQL ACID transactions lock campaign & wallet rows to prevent race conditions and overfunding.",
        },
        {
          title: "3. Integer-Paise Ledger",
          detail:
            "Immutable debit/credit entries recorded in integer paise—eliminating floating-point rounding drift.",
        },
        {
          title: "4. Escrow & Payout Split",
          detail:
            "Milestone approvals release funds; reported creator earnings split proportionally to backers up to the cap.",
        },
      ],
      tradeoffs: [
        {
          title: "Why Integer Paise over Floats?",
          detail:
            "Avoids binary floating-point precision errors during proportional payout splits and strict ledger reconciliation.",
        },
        {
          title: "Why Pessimistic Row Locking?",
          detail:
            "Guarantees strict serializability under concurrent backer bursts without complex client-side retry loops.",
        },
      ],
    },
  },
  {
    id: "adhyatma",
    title: "Adhyatma",
    category: "Full-Stack Web App",
    badge: "DEPLOYED",
    date: "Sep 2026",
    tagline:
      "Full-stack practice-tracking platform computing real-time streaks and 30-day consistency analytics from logged sessions.",
    image: "/images/adhyatma.jpg",
    bullets: [
      {
        lead: "Real-Time Analytics:",
        text: "Computes live streaks and 30-day session trends with cleanly separated MongoDB/Mongoose user and practice schemas.",
      },
      {
        lead: "Hardened Auth:",
        text: "NextAuth.js, bcrypt hashing, and JWT sessions with server-side identity checks on every REST route to prevent cross-user data leaks.",
      },
      {
        lead: "Clean Architecture:",
        text: "Centralized React Context state layer decoupling UI from persistence, shipped on Vercel with GitHub CI/CD.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "NextAuth",
      "Tailwind",
    ],
    liveUrl: "https://adhyatma.vercel.app",
    githubUrl: "https://github.com/srijan1636",
  },
  {
    id: "mannmitra",
    title: "MannMitra",
    category: "HealthTech / Hackathon Finalist",
    badge: "FINALIST",
    date: "Feb 2026",
    tagline:
      "Accessible student mental health platform connecting college students with counselors and guided support resources.",
    visualFallback: {
      eyebrow: "VIT BHOPAL × JOHNS HOPKINS UNIVERSITY",
      title: "Health Hack 2026 Finalist",
      subtitle:
        "Privacy-first student counseling & accessible mental health support architecture",
    },
    bullets: [
      {
        lead: "Johns Hopkins Health Hack:",
        text: "Selected as a Finalist at the VIT Bhopal × Johns Hopkins University Health Hack 2026.",
      },
      {
        lead: "Low-Friction Access:",
        text: "Designed a privacy-first onboarding flow and responsive UI to reduce barriers for students seeking timely counselor support.",
      },
      {
        lead: "Rapid Execution:",
        text: "Architected and shipped an end-to-end working prototype under strict hackathon time constraints.",
      },
    ],
    stack: ["JavaScript", "React", "Node.js", "Tailwind CSS"],
    githubUrl:
      "https://github.com/srijan1636/Mental-Health--accessibility-Platform",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Incoming Data Engineer Intern",
    org: "v4c.ai",
    period: "Jan 2027",
    location: "Chennai, India",
    badge: "INCOMING",
    bullets: [],
  },
  {
    role: "Lead — Microsoft Technical Club",
    org: "VIT Bhopal University",
    period: "Jun 2025 – Jun 2026",
    location: "Bhopal, MP",
    badge: "LEADERSHIP",
    bullets: [
      "Spearheaded end-to-end technical operations and resource planning for 4 major campus initiatives, scaling active engagement to 300+ developers.",
      "Led cross-functional student teams to execute workshops and hackathons with structured problem-solving frameworks.",
    ],
  },
  {
    role: "Community Contributor",
    org: "StartupParty",
    period: "Dec 2025 – Jul 2026",
    location: "New Delhi",
    badge: "STRATEGY",
    bullets: [
      "Selected for weekly strategic roundtables with founders to evaluate early-stage tech products, business models, and market viability.",
      "Provided structured feedback on customer positioning, product-led growth, and operational scaling.",
    ],
  },
  {
    role: "Electoral Literacy Representative",
    org: "Election Commission of India",
    period: "May 2024 – Jun 2024",
    location: "New Delhi",
    badge: "CIVIC & DATA",
    bullets: [
      "Partnered with the Office of District Magistrate (South West Delhi) to coordinate public awareness initiatives and field outreach logistics.",
      "Managed and reconciled large-scale voter registration datasets, enforcing strict process compliance and 100% record accuracy.",
    ],
  },
];

export const EDUCATION = {
  school: "VIT Bhopal University",
  degree: "B.Tech in Computer Science and Engineering",
  period: "Sep 2023 – Jun 2027",
  cgpa: "8.49 CGPA",
  focus:
    "Backend systems, data engineering, full-stack architecture, and distributed workflows.",
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Database Management Systems",
    "Object-Oriented Programming",
    "System Design",
    "Computer Networks",
  ],
  honors: [
    "Finalist — VIT Bhopal × Johns Hopkins Health Hack (2026)",
    "Letter of Recommendation — Endorsed by CSE faculty for academic work",
    "Shortlisted — Yale IT Summer Internship (Interview Rounds, from a highly competitive applicant pool)",

    "Core Team Member — VIT Bhopal Techno-Cultural Fest (7,000+ attendees)",
    "Media Recognition — Featured twice in Hindustan Times",
  ],
};
