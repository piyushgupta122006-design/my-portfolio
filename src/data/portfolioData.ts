export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  kicker: string;
  statusBadge?: string;
  problem: string;
  metrics: ProjectMetric[];
  tags: string[];
  detailsHeading: string;
  details: string[];
  note?: string;
  liveUrl?: string;
  repoUrl?: string;
  visualType: "studyhub" | "flashcrush" | "kairo" | "stresssense" | "quickqr";
  flip?: boolean;
}

export interface SkillEntry {
  label: string;
  size?: "xl" | "lg";
  note?: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  wide?: boolean;
  defaultNote: string;
  skills: SkillEntry[];
}

export const PORTFOLIO_PROFILE = {
  initials: "PG",
  firstName: "Piyush",
  lastName: "Gupta",
  fullName: "Piyush Gupta",
  headlineStatus: "BSc CS (SYCS) · Full-Stack & AI Builder · Open for Roles",
  eyebrow: "AI · Full-Stack · Client-Side Systems",
  lede: "I build fast web platforms, privacy-first WebAssembly utilities, and intelligent software — from campus academic portals adopted by 107+ peers to Kairo, a desktop-first AI assistant currently in active development.",
  portraitImage: "/assets/about-back.jpg",
  portraitAlt: "Stylized blue portrait illustration of Piyush Gupta working with neural networks and modern UI telemetry",
  portraitFigureLabel: "Fig. 01",
  portraitCaption: "BSc CS (SYCS) · 20 y/o Builder",
  chipA: { kicker: "BNN CS Study Hub", label: "107+ Active Peers" },
  chipB: { kicker: "Kairo AI Assistant", label: "In Development" },
  email: "piyushgupta122006@gmail.com",
  phoneDisplay: "+91 8928867564",
  phoneHref: "tel:+918928867564",
  githubUsername: "piyushgupta122006-design",
  location: "Bhiwandi / Mumbai, India",
  degree: "B.Sc. Computer Science",
  yearBadge: "Second Year (SYCS) · 2025–2028",
  college: "BNN College, Bhiwandi (University of Mumbai)",
  links: {
    github: "https://github.com/piyushgupta122006-design",
    linkedin: "https://www.linkedin.com/in/piyush-gupta-377694335/",
    youtube: "https://www.youtube.com/@SigmaHaddi-n5k",
    instagram: "https://www.instagram.com/gpiyush66/",
    vercel: "https://vercel.com/piyush-guptas-projects-b1f6f8f9",
  },
};

export const TICKER_ITEMS = [
  { bold: "SYCS", label: "B.Sc. Computer Science (2nd Year)" },
  { bold: "107+", label: "Study Hub active student users" },
  { bold: "17+", label: "Wasm & AI tools in FlashCrush" },
  { bold: "100%", label: "Client-side on-device privacy" },
  { bold: "Kairo", label: "Desktop-first AI (in development)" },
  { bold: "5", label: "Full-stack & AI systems" },
];

export const ENGINEERING_PRINCIPLES = [
  {
    roman: "i.",
    title: "Compute on the client first",
    body: "Offloading PDF processing, OCR, and AI inference to WebAssembly & ONNX removes server latency and keeps user files 100% private.",
  },
  {
    roman: "ii.",
    title: "Build for real peers",
    body: "Software gets sharper when 100+ classmates depend on it during exam week — clarity, mobile speed, and role-safe access matter more than hype.",
  },
  {
    roman: "iii.",
    title: "Design the desktop workflow",
    body: "With Kairo AI currently under development, the focus is making AI assistance feel native to a developer's desktop rather than trapped in browser tabs.",
  },
];

export const MILESTONES = [
  {
    date: "2025 – 2028",
    text: "Enrolled in B.Sc. Computer Science at BNN College, Bhiwandi (University of Mumbai) — currently in Second Year (SYCS).",
  },
  {
    date: "2025",
    text: "Co-built and launched BNN CS Study Hub with role-based Firestore analytics, serving 107+ active CS students across 4 semesters.",
  },
  {
    date: "2026",
    text: "Shipped FlashCrush (17+ client-side Wasm & ONNX tools), StressSense biometric prototype, and Quick QR Tool.",
  },
  {
    date: "Current",
    text: "Engineering Kairo AI Assistant — a desktop-first AI workflow companion currently in active development.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "studyhub",
    number: "01",
    title: "BNN CS Study Hub",
    subtitle: "FYCS & SYCS Digital Library",
    kicker: "Full-Stack · EdTech · Production",
    problem:
      "Students waste critical study time hunting through scattered WhatsApp forwards for notes and PYQs. BNN CS Study Hub unifies 4 semesters of curriculum in an installable PWA.",
    metrics: [
      { value: "107+", label: "active student users" },
      { value: "4 Semesters", label: "structured syllabus vault" },
      { value: "0 ms", label: "in-browser PDF reader lag" },
    ],
    tags: ["React 19", "Vite 7", "Firebase Firestore", "Firebase Auth", "Tailwind CSS 4", "PWA"],
    detailsHeading: "Architecture & impact",
    details: [
      "Co-engineered with Rishikesh Shau (Lead / Primary) with Piyush Gupta as Secondary Developer & contributor.",
      "Integrated Google One-Tap OAuth & strict Admin/Student RBAC rules in Firebase Firestore.",
      "Built in-browser PDF reading via pdfjs-dist, atomic download popularity counters, and offline PWA caching.",
    ],
    note: "Academic source repository is private; live platform is publicly accessible.",
    liveUrl: "https://fycs-study-hub.vercel.app/",
    visualType: "studyhub",
  },
  {
    id: "flashcrush",
    number: "02",
    title: "FlashCrush",
    subtitle: "100% Client-Side File & AI Studio",
    kicker: "WebAssembly · On-Device AI · PWA",
    problem:
      "Online PDF and image utilities upload sensitive documents to remote servers and paywall basic batch actions. FlashCrush runs the entire pipeline locally in your browser.",
    metrics: [
      { value: "17+", label: "PDF & image tools" },
      { value: "100%", label: "client-side confidentiality" },
      { value: "0 ms", label: "server upload latency" },
    ],
    tags: ["React.js", "Vite", "WebAssembly (Wasm)", "ONNX AI", "Tesseract OCR", "IndexedDB", "Google Drive API"],
    detailsHeading: "Engine breakdown",
    details: [
      "8+ PDF super-tools including lossless compression (up to 80% smaller), AES-256 lock/unlock, page merge/split, and 12-language OCR.",
      "7+ image utilities featuring exact target-KB byte compression, bulk ZIP processing, and on-device ONNX background removal.",
      "IndexedDB offline file vault plus optional Google Drive OAuth sync with $0/mo server compute overhead.",
    ],
    liveUrl: "https://piyush-flash-crush-files.vercel.app/",
    repoUrl: "https://github.com/piyushgupta122006-design/flash-crush-files",
    visualType: "flashcrush",
    flip: true,
  },
  {
    id: "kairo",
    number: "03",
    title: "Kairo AI Assistant",
    subtitle: "Desktop-First AI Companion",
    kicker: "Desktop AI · Automation",
    statusBadge: "In Development",
    problem:
      "Switching back and forth between desktop apps and browser chat windows breaks flow. Kairo is being designed as a desktop-first AI assistant that lives right where you work.",
    metrics: [
      { value: "Desktop", label: "native-first architecture" },
      { value: "In Dev", label: "currently building core modules" },
      { value: "Workflow", label: "context-aware orchestration" },
    ],
    tags: ["Desktop-First", "AI Assistant", "Python", "TypeScript", "LLM Tooling", "In Development"],
    detailsHeading: "What is in development",
    details: [
      "Designing a fast desktop command palette and modular assistant pipeline for everyday developer & study tasks.",
      "Architecting clean separation between UI trigger, structured prompt routing, and extensible tool execution.",
      "Currently in active development — core modules, UI polish, and system integrations are being iteratively built.",
    ],
    note: "Active WIP project — architecture and repository details will be expanded as milestones ship.",
    visualType: "kairo",
  },
  {
    id: "stresssense",
    number: "04",
    title: "StressSense",
    subtitle: "Biometric Telemetry Monitor",
    kicker: "Telemetry · IoT Prototype",
    problem:
      "Physiological stress indicators like GSR and heart pulse fluctuate rapidly and need clean visual thresholds rather than raw unreadable sensor streams.",
    metrics: [
      { value: "GSR + BPM", label: "biometric signals tracked" },
      { value: "Live", label: "real-time telemetry graphing" },
      { value: "Web + App", label: "companion UI prototype" },
    ],
    tags: ["JavaScript", "Telemetry UI", "Data Visualization", "Web Prototype", "Android (In Dev)"],
    detailsHeading: "Prototype scope",
    details: [
      "Real-time telemetry dashboard visualizing galvanic skin response (GSR), pulse metrics, and threshold alerts.",
      "Built lightweight web frontend first to validate sensor charts while companion Android integration progresses.",
    ],
    liveUrl: "https://stress-sense-pvs.vercel.app/",
    visualType: "stresssense",
    flip: true,
  },
  {
    id: "quickqr",
    number: "05",
    title: "Quick QR Tool",
    subtitle: "Instant Client-Side Encoder",
    kicker: "Frontend · Open Source Utility",
    problem:
      "Many QR generators inject tracking redirects or gate SVG downloads behind signups. Quick QR encodes dynamic payloads cleanly on the client.",
    metrics: [
      { value: "SVG / PNG", label: "instant raster downloads" },
      { value: "Custom", label: "palette configuration" },
      { value: "0", label: "tracking redirects or signups" },
    ],
    tags: ["JavaScript", "REST API", "Async / Await", "DOM APIs", "GitHub Pages"],
    detailsHeading: "Implementation",
    details: [
      "Asynchronous QR generation engine with instant live preview, color customization, and clean image export.",
    ],
    liveUrl: "https://piyushgupta122006-design.github.io/QR-Generator/",
    repoUrl: "https://github.com/piyushgupta122006-design/QR-Generator",
    visualType: "quickqr",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "sk-lang",
    index: "01",
    title: "Languages",
    wide: true,
    defaultNote: "Hover or tap any highlighted skill to see where I use it.",
    skills: [
      {
        label: "JavaScript",
        size: "xl",
        note: "Primary web language across FlashCrush, Study Hub, StressSense, and DOM tooling.",
      },
      {
        label: "TypeScript",
        size: "xl",
        note: "Strict typed React architectures, modular data modeling, and maintainable UI state.",
      },
      {
        label: "Python",
        size: "lg",
        note: "AI automation scripts, LLM workflows, and backend experiments for Kairo AI.",
      },
      {
        label: "Java & C++",
        size: "lg",
        note: "BSc CS undergraduate coursework for OOP, Data Structures, and Algorithms.",
      },
    ],
  },
  {
    id: "sk-ai",
    index: "02",
    title: "AI · Client Compute",
    defaultNote: "Combining cloud LLMs with on-device browser inference.",
    skills: [
      {
        label: "Gemini API",
        note: "Multi-modal reasoning, prompt engineering, and structured AI tool workflows.",
      },
      {
        label: "WebAssembly",
        note: "Zero-server file manipulation & compression engine powering FlashCrush.",
      },
      {
        label: "ONNX AI",
        note: "On-device neural background removal directly in browser memory.",
      },
      { label: "Tesseract OCR" },
    ],
  },
  {
    id: "sk-fe",
    index: "03",
    title: "Frontend",
    defaultNote: "Fast interfaces engineered for both desktop and mobile viewports.",
    skills: [
      {
        label: "React",
        note: "React 18/19 component systems, custom hooks, and state-driven UI across all flagship apps.",
      },
      {
        label: "HTML5 & CSS3",
        note: "Grid/Flexbox systems, custom animations, print stylesheets, and fluid clamp typography.",
      },
      { label: "Tailwind CSS" },
      { label: "Framer Motion" },
    ],
  },
  {
    id: "sk-be",
    index: "04",
    title: "Backend & Data",
    defaultNote: "Serverless databases, auth, and persistent offline storage.",
    skills: [
      {
        label: "Firebase",
        note: "Firestore real-time counters, Google OAuth, and role rules in BNN CS Study Hub.",
      },
      {
        label: "Node.js",
        note: "CLI tooling, GitHub API/calendar data pipelines, and backend runtime logic.",
      },
      {
        label: "IndexedDB",
        note: "Offline-first browser vault storing file history privately on the user's device.",
      },
      { label: "REST APIs" },
      { label: "SQL / DBMS" },
    ],
  },
  {
    id: "sk-ops",
    index: "05",
    title: "Infra & Tooling",
    defaultNote: "Automated deployments and rapid iteration.",
    skills: [
      {
        label: "Vite",
        note: "Sub-second HMR and optimized production builds with PWA service workers.",
      },
      {
        label: "Vercel",
        note: "Continuous Git-to-production deployment hosting portfolio and web apps.",
      },
      {
        label: "Git & GitHub",
        note: "Version control, GitHub Actions automation, and clean commit history.",
      },
      { label: "PWA" },
    ],
  },
];

export const CS_FUNDAMENTALS = [
  "Data Structures",
  "Algorithms",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "OOP",
  "System Design",
];

export const EDUCATION_ENTRIES = [
  {
    date: "2025 – 2028",
    title: "B.Sc. Computer Science (SYCS — 2nd Year)",
    org: "BNN College, Bhiwandi · University of Mumbai",
    badge: "Currently Studying · SYCS",
    points: [
      "Second-year Computer Science undergraduate focusing on Data Structures, DBMS, Operating Systems, and Software Engineering.",
      "Co-created the BNN CS Study Hub platform adopted by 107+ fellow students across FYCS & SYCS batches.",
    ],
  },
];

export const EXPERIENCE_ENTRIES = [
  {
    date: "2025 – Present",
    title: "Independent Full-Stack & AI Systems Builder",
    org: "Self-Driven Engineering & Campus Projects",
    points: [
      "Architected and deployed FlashCrush (17+ client-side WebAssembly & ONNX utilities) and StressSense telemetry prototype on Vercel.",
      "Maintained real-time campus infrastructure via BNN CS Study Hub serving 107+ active users.",
      "Currently designing and building Kairo AI Assistant — a desktop-first AI productivity companion.",
    ],
  },
];

export const CREDENTIAL_SLOTS = [
  {
    group: "Degree",
    items: ["B.Sc. Computer Science — Second Year (SYCS), 2025–2028 (In Progress)"],
  },
  {
    group: "Active Build",
    items: ["Kairo AI Assistant (Desktop-first AI workflow tool — In Development)"],
  },
  {
    group: "Live Ships",
    items: ["BNN CS Study Hub · FlashCrush Studio · StressSense · Quick QR Tool"],
  },
  {
    group: "Credentials",
    items: ["Detailed achievements, ratings & verified certificates — scheduled for next update"],
  },
];
