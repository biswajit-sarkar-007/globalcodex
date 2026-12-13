export type ProgramItem = {
  id: string;
  code: string;
  title: string;
  badge: string;
  description: string;
  whoItIsFor: string;
  cadence: string;
  prerequisite: string;
  outcome: string;
  highlights: string[];
};

export type ProjectInitiative = {
  id: string;
  title: string;
  category: "Web" | "DSA Tools" | "AI/ML" | "Hackathon";
  status: "In Progress" | "Open for Contributors" | "Planned";
  description: string;
  stack: string[];
  linkLabel: string;
  linkHref: string;
};

export type EventItem = {
  id: string;
  title: string;
  dateLabel: string;
  type: "Kickoff" | "Study Circle" | "Workshop" | "Opportunity";
  status: "Planned" | "Starting Soon" | "Open for Interest";
  location: string;
  description: string;
  ctaLabel: string;
};

export type OpenRole = {
  id: string;
  role: string;
  track: string;
  description: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export const COMMUNITY_META = {
  name: "Global CodeX",
  tagline: "Code Without Borders",
  foundedYear: "2025",
  location: "Krishnanagar, West Bengal",
  campus: "Serving GKC Campus & beyond",
  model: "Independent · Non-Profit · Student-Driven",
  email: "biswajit.codes@gmail.com",
  linkedinUrl: "https://www.linkedin.com/company/globalcodex/posts/",
  whatsappUrl: "https://chat.whatsapp.com/JzqsXlSYcfrKKJuj5h0ILb",
  heroSubtext:
    "An independent, non-profit student tech community helping college students turn classroom theory into real-world engineering — through DSA study circles, AI/ML tracks, hackathon squads, and open-source builds.",
  aboutBlurb:
    "We bridge the gap between classroom learning and real-world engineering by turning ideas into collaborative action — starting fresh from Krishnanagar.",
};

export const STATS_STRIP = [
  { label: "FOUNDED", value: "2025", detail: "Brand-new independent launch" },
  { label: "BASE", value: "Krishnanagar, WB", detail: "GKC Campus & beyond" },
  { label: "STATUS", value: "Now Open", detail: "Accepting founding members" },
  { label: "COST", value: "100% Free", detail: "Non-profit & student-led" },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Join Our Community in 1 click",
    description:
      "Hop into our official WhatsApp community and introduce yourself — whether you're writing your first loop or prepping for placements.",
  },
  {
    step: "02",
    title: "Pick a Track & Meet Peers",
    description:
      "Get matched into a focused circle: DSA Mastery, AI/ML & Web Dev, Hackathon Squads, or Open-Source Builds.",
  },
  {
    step: "03",
    title: "Show Up Weekly & Ship Real Work",
    description:
      "Practice problems together, push real code via GitHub PRs, and team up for regional and national hackathons.",
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "hackathons",
    code: "01 // SQUADS",
    title: "Hackathon Squads & Prep",
    badge: "Hackathon",
    description:
      "Form balanced teams across frontend, backend, AI, and design. Brainstorm ideas, validate scopes, and ship working prototypes together.",
    whoItIsFor: "Students who want to compete in hackathons but need a reliable squad.",
    cadence: "Bi-weekly squad mixers + sprint prep",
    prerequisite: "None — beginners & builders paired together",
    outcome: "Ready-to-compete team + working prototype",
    highlights: ["Squad matchmaking", "Pitch & demo prep", "Weekend sprint check-ins"],
  },
  {
    id: "dsa",
    code: "02 // ALGORITHMS",
    title: "DSA & Coding Mastery",
    badge: "DSA",
    description:
      "Consistent peer problem-solving circles, pattern breakdowns, and mock technical discussions focused on placement & internship readiness.",
    whoItIsFor: "Beginners starting out and pre-final year students prepping for interviews.",
    cadence: "Weekly guided problem-solving circle",
    prerequisite: "Basic syntax in C++, Java, or Python",
    outcome: "Strong pattern intuition & interview confidence",
    highlights: ["Weekly topic sheets", "Peer code walkthroughs", "Contest post-mortems"],
  },
  {
    id: "aiml",
    code: "03 // INTELLIGENCE",
    title: "AI, ML & Dev Tracks",
    badge: "AI/ML",
    description:
      "Structured learning paths from Python fundamentals and modern web engineering to applied machine learning and LLM tooling.",
    whoItIsFor: "Curious builders ready to move beyond passive video tutorials.",
    cadence: "Weekly study track + mini-project checkpoints",
    prerequisite: "Curiosity & willingness to experiment",
    outcome: "Hands-on notebooks & deployed web/AI demos",
    highlights: ["Curated roadmaps", "Hands-on mini-builds", "Peer architecture reviews"],
  },
  {
    id: "opensource",
    code: "04 // BUILD",
    title: "Open-Source & Projects",
    badge: "Open Source",
    description:
      "Collaborate on real repositories using Git workflows, pull requests, and issue tracking — building a portfolio that proves what you can ship.",
    whoItIsFor: "Students with project ideas seeking co-builders and honest code reviews.",
    cadence: "Async GitHub collaboration + weekly PR reviews",
    prerequisite: "Basic Git or willingness to learn it",
    outcome: "Public GitHub contributions & real portfolio",
    highlights: ["Git & PR workflow", "Shared community repos", "Public demo showcases"],
  },
  {
    id: "alerts",
    code: "05 // RADAR",
    title: "Opportunities & Tech Alerts",
    badge: "Alerts",
    description:
      "Verified updates on upcoming hackathons, coding contests, internship openings, and student developer programs — without noisy spam.",
    whoItIsFor: "Every member looking to stay ahead of deadlines and registrations.",
    cadence: "Curated weekly digest & urgent deadline pings",
    prerequisite: "Open to all Cohort 01 members",
    outcome: "Never miss a hackathon or internship deadline",
    highlights: ["Curated deadlines", "Internship & fellowship radar", "Regional & national events"],
  },
];

export const WHY_JOIN = [
  {
    title: "Learn Beyond the Classroom",
    description:
      "Move from textbook theory to shipping real software with Git, APIs, models, and live deployments.",
  },
  {
    title: "Find Your Tribe",
    description:
      "Meet ambitious peers around GKC Campus and Krishnanagar who actually want to build and debug together.",
  },
  {
    title: "Accelerate Your Career",
    description:
      "Build verifiable projects, sharpen DSA fundamentals, and get honest feedback before interviews.",
  },
  {
    title: "Supportive Growth Culture",
    description:
      "Zero gatekeeping. Whether it's your first loop or a distributed backend, you'll have peers in your corner.",
  },
];

export const INITIATIVES: ProjectInitiative[] = [
  {
    id: "gcx-web",
    title: "Global CodeX Community Hub",
    category: "Web",
    status: "In Progress",
    description:
      "Our official open-source community home built with React, TypeScript, Tailwind CSS, and Stageshow interactive demos.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    linkLabel: "Contribute to Hub",
    linkHref: "#join",
  },
  {
    id: "dsa-tracker",
    title: "Cohort 01 DSA Pattern Tracker",
    category: "DSA Tools",
    status: "Planned",
    description:
      "A lightweight, zero-clutter study tracker for our weekly DSA circles — built by founding members for founding members.",
    stack: ["TypeScript", "JSON", "Vite"],
    linkLabel: "Join Build Team",
    linkHref: "#join",
  },
  {
    id: "hackathon-kit",
    title: "Starter Hackathon Boilerplate",
    category: "Hackathon",
    status: "Open for Contributors",
    description:
      "A clean full-stack + AI starter template so Cohort 01 squads can skip setup boilerplate during 24-hour sprints.",
    stack: ["Next.js", "FastAPI", "Python"],
    linkLabel: "Propose Features",
    linkHref: "#join",
  },
  {
    id: "ml-notebook-commons",
    title: "Applied AI/ML Study Notebooks",
    category: "AI/ML",
    status: "Planned",
    description:
      "Beginner-friendly, reproducible Jupyter notebooks covering data cleaning, classical ML, and RAG experiments.",
    stack: ["Python", "PyTorch", "Jupyter"],
    linkLabel: "Volunteer for Track",
    linkHref: "#join",
  },
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "cohort-01-kickoff",
    title: "Cohort 01: Founding Member Orientation",
    dateLabel: "Upcoming · Launch Kickoff",
    type: "Kickoff",
    status: "Planned",
    location: "Krishnanagar (GKC Campus) & Online",
    description:
      "Our very first community session. Meet fellow founding students, vote on weekly timings, and pick your primary learning track.",
    ctaLabel: "Reserve Spot in Cohort 01",
  },
  {
    id: "dsa-circle-01",
    title: "DSA Study Circle — Week 01",
    dateLabel: "Starting Soon · Weekly",
    type: "Study Circle",
    status: "Starting Soon",
    location: "Online / Peer Group",
    description:
      "First guided problem-solving session covering arrays, hashing, and clean complexity analysis for beginners and interview preppers.",
    ctaLabel: "Join DSA Track",
  },
  {
    id: "squad-mixer",
    title: "First Hackathon Squad Mixer",
    dateLabel: "Open for Interest",
    type: "Workshop",
    status: "Open for Interest",
    location: "Krishnanagar & LinkedIn Group",
    description:
      "Looking for teammates for upcoming national hackathons? Pitch an idea or join a squad with complementary skills.",
    ctaLabel: "Register Interest",
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "dsa-lead",
    role: "DSA & Competitive Coding Lead",
    track: "Algorithms Track",
    description: "Curate weekly problem sets and host beginner-friendly walkthroughs.",
  },
  {
    id: "aiml-lead",
    role: "AI / ML Track Lead",
    track: "Intelligence Track",
    description: "Guide study sessions on Python, ML foundations, and practical AI builds.",
  },
  {
    id: "oss-lead",
    role: "Web & Open-Source Maintainer",
    track: "Build Track",
    description: "Help review student PRs, maintain starter repos, and mentor first-time contributors.",
  },
  {
    id: "community-lead",
    role: "Design & Community Coordinator",
    track: "Operations",
    description: "Shape visual identity, coordinate GKC Campus outreach, and track opportunities.",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "Have you conducted any events yet?",
    a: "No — Global CodeX is brand new (founded in 2025). We don't inflate numbers or invent past events. Cohort 01 Orientation is our very first session, and you can be part of it from day one.",
  },
  {
    q: "Is Global CodeX free to join?",
    a: "Yes, 100% free. Global CodeX is an independent, non-profit student community run by students in Krishnanagar. There are no membership fees or paid tiers.",
  },
  {
    q: "Do I need prior coding or hackathon experience?",
    a: "Not at all. First-year beginners who are just starting to code are welcome alongside experienced builders. Our tracks are designed so peers learn from each other.",
  },
  {
    q: "Do I have to be from GKC Campus to join?",
    a: "While we are based in Krishnanagar and serve GKC Campus, any motivated student from nearby colleges or beyond is welcome to join our online and hybrid tracks.",
  },
];
